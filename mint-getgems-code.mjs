import {
    TonClient,
    WalletContractV4,
    internal,
    beginCell,
    toNano,
    Address,
    Cell
} from '@ton/ton';
import { mnemonicToPrivateKey } from '@ton/crypto';
import dotenv from 'dotenv';

dotenv.config();

// ============================================================================
// GETGEMS NFT ITEM CODE - Распознаётся TonAPI/Tonviewer в testnet
// Code hash: 77194588ec1d50128c6e277c6c45109c91fbbcb3439bfb61fbb1d6b532f94211
// ============================================================================
const GETGEMS_NFT_ITEM_CODE_HEX = `b5ee9c7201020d010001d2000114ff00f4a413f4bcf2c80b0102016202030202ce04050009a11f9fe00502012006070201200b0c02db0c8871c02497c0f83434c0c05c6c2497c0f83e903e900c7e800c5c75c87e800c7e800c3c00812ce3850c1b088d148cb1c17cb865407e90350c0408fc00f801b4c7f4cfe08417f30f45148c2ea3a24c840dd78c9004f6cf380c0d0d0d4d60840bf2c9a884aeb8c097c12103fcbc20080900113e910c1c2ebcb8536001f65135c705f2e191fa4021f001fa40d20031fa00820afaf0801ba121945315a0a1de22d70b01c300209206a19136e220c2fff2e192218e3e821005138d91c85009cf16500bcf16712449145446a0708010c8cb055007cf165005fa0215cb6a12cb1fcb3f226eb39458cf17019132e201c901fb00104794102a375be20a00727082108b77173505c8cbff5004cf1610248040708010c8cb055007cf165005fa0215cb6a12cb1fcb3f226eb39458cf17019132e201c901fb000082028e3526f0018210d53276db103744006d71708010c8cb055007cf165005fa0215cb6a12cb1fcb3f226eb39458cf17019132e201c901fb0093303234e25502f003003b3b513434cffe900835d27080269fc07e90350c04090408f80c1c165b5b60001d00f232cfd633c58073c5b3327b5520`;

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function main() {
    console.log('🎨 Mint NFT with Getgems Code\n');
    console.log('═══════════════════════════════════════════════════════════════');

    const MNEMONIC = process.env.MNEMONIC;
    const TONCENTER_API_KEY = process.env.TONCENTER_API_KEY;
    const NETWORK = process.env.NETWORK || 'testnet';
    const COLLECTION_ADDRESS = process.env.COLLECTION_ADDRESS;

    if (!MNEMONIC) {
        console.error('❌ MNEMONIC not set in .env');
        process.exit(1);
    }

    if (!COLLECTION_ADDRESS) {
        console.error('❌ COLLECTION_ADDRESS not set in .env');
        console.log('   Run deploy-getgems-code.mjs first to deploy a collection');
        process.exit(1);
    }

    const nftItemCode = Cell.fromBoc(Buffer.from(GETGEMS_NFT_ITEM_CODE_HEX, 'hex'))[0];
    console.log(`📦 NFT Item code hash: ${nftItemCode.hash().toString('hex')}`);
    console.log(`   (This should match getgems code hash: 77194588ec1d50128c6e277c6c45109c91fbbcb3439bfb61fbb1d6b532f94211)\n`);

    const keyPair = await mnemonicToPrivateKey(MNEMONIC.split(' '));
    const wallet = WalletContractV4.create({ workchain: 0, publicKey: keyPair.publicKey });

    const client = new TonClient({
        endpoint: NETWORK === 'testnet' 
            ? 'https://testnet.toncenter.com/api/v2/jsonRPC' 
            : 'https://toncenter.com/api/v2/jsonRPC',
        apiKey: TONCENTER_API_KEY,
        timeout: 60000
    });

    const walletContract = client.open(wallet);
    console.log(`🔑 Wallet: ${wallet.address.toString({ testOnly: NETWORK === 'testnet' })}`);
    console.log(`📍 Collection: ${COLLECTION_ADDRESS}\n`);

    const collectionAddress = Address.parse(COLLECTION_ADDRESS);

    // Get next item index from collection
    let nextIndex = 0;
    try {
        const result = await client.runMethod(collectionAddress, 'get_collection_data');
        nextIndex = Number(result.stack.readBigNumber());
        console.log(`📊 Next NFT index: ${nextIndex}`);
    } catch (e) {
        console.log(`📊 Using default index: 0`);
    }

    // NFT item content (offchain)
    const nftContentUrl = `https://nahuy.online/nft/og/json/${nextIndex}.json`;
    const nftContent = beginCell()
        .storeUint(1, 8) // offchain marker
        .storeStringTail(nftContentUrl)
        .endCell();

    // Calculate NFT item address before deployment
    // NFT item data: index (64 bits) + collection_address + owner_address + content (ref)
    const nftItemData = beginCell()
        .storeUint(nextIndex, 64)
        .storeAddress(collectionAddress)
        .endCell();

    const nftItemAddress = contractAddress(0, { code: nftItemCode, data: nftItemData });
    console.log(`📍 NFT Item Address: ${nftItemAddress.toString({ testOnly: NETWORK === 'testnet' })}`);
    console.log(`   Content URL: ${nftContentUrl}\n`);

    // Build mint message
    // op::mint = 1, query_id, index, amount, nft_content (ref)
    const mintMessage = beginCell()
        .storeUint(1, 32)              // op::mint
        .storeUint(0, 64)              // query_id
        .storeUint(nextIndex, 64)      // index
        .storeCoins(toNano('0.05'))    // amount to forward
        .storeRef(nftContent)          // nft content
        .endCell();

    console.log('🚀 Minting NFT...');
    const seqno = await walletContract.getSeqno();
    console.log(`   Seqno: ${seqno}`);

    await walletContract.sendTransfer({
        seqno,
        secretKey: keyPair.secretKey,
        messages: [internal({
            to: collectionAddress,
            value: toNano('0.1'),
            body: mintMessage
        })]
    });

    console.log('   ✅ Transaction sent! Waiting for confirmation...\n');

    // Wait for minting
    for (let i = 0; i < 30; i++) {
        await sleep(3000);
        try {
            const state = await client.getContractState(nftItemAddress);
            if (state.state === 'active') {
                console.log('═══════════════════════════════════════════════════════════════');
                console.log('✅ NFT MINTED SUCCESSFULLY!\n');
                console.log(`   NFT Item: ${nftItemAddress.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log(`   Index: ${nextIndex}`);
                console.log(`   Owner: ${wallet.address.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log(`   Content: ${nftContentUrl}`);
                console.log('\n   View on Tonviewer:');
                console.log(`   https://testnet.tonviewer.com/${nftItemAddress.toString()}`);
                console.log('═══════════════════════════════════════════════════════════════\n');
                return;
            }
        } catch (e) {}
        process.stdout.write(`   Waiting... (${i+1}/30)\r`);
    }

    console.log('\n⚠️ Minting timeout - check transaction status');
}

// Helper to calculate contract address
function contractAddress(workchain, { code, data }) {
    const stateInit = beginCell()
        .storeBit(0) // no split_depth
        .storeBit(1) // has code
        .storeRef(code)
        .storeBit(1) // has data
        .storeRef(data)
        .storeBit(0) // no library
        .endCell();
    
    const hash = stateInit.hash();
    return Address.parseRaw(`${workchain}:${hash.toString('hex')}`);
}

main().catch(console.error);
