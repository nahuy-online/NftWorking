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

// ============================================================================
// GETGEMS NFT COLLECTION CODE
// Code hash: 64bb2d4661b5f2dc1a83bf5cbbe09e92ac0b460a1b879a5519386fca4c348bca
// ============================================================================
const GETGEMS_COLLECTION_CODE_HEX = `b5ee9c720102140100021f000114ff00f4a413f4bcf2c80b0102016202030202cd04050201200e0f04e7d10638048adf000e8698180b8d848adf07d201800e98fe99ff6a2687d20699fea6a6a184108349e9ca829405d47141baf8280e8410854658056b84008646582a802e78b127d010a65b509e58fe59f80e78b64c0207d80701b28b9e382f970c892e000f18112e001718112e001f181181981e0024060708090201200a0b00603502d33f5313bbf2e1925313ba01fa00d43028103459f0068e1201a44343c85005cf1613cb3fccccccc9ed54925f05e200a6357003d4308e378040f4966fa5208e2906a4208100fabe93f2c18fde81019321a05325bbf2f402fa00d43022544b30f00623ba9302a402de04926c21e2b3e6303250444313c85005cf1613cb3fccccccc9ed54002c323401fa40304144c85005cf1613cb3fccccccc9ed54003c8e15d4d43010344130c85005cf1613cb3fccccccc9ed54e05f04840ff2f00201200c0d003d45af0047021f005778018c8cb0558cf165004fa0213cb6b12ccccc971fb008002d007232cffe0a33c5b25c083232c044fd003d0032c03260001b3e401d3232c084b281f2fff2742002012010110025bc82df6a2687d20699fea6a6a182de86a182c40043b8b5d31ed44d0fa40d33fd4d4d43010245f04d0d431d430d071c8cb0701cf16ccc980201201213002fb5dafda89a1f481a67fa9a9a860d883a1a61fa61ff480610002db4f47da89a1f481a67fa9a9a86028be09e008e003e00b0`;

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function main() {
    console.log('🚀 Deploy NFT Collection with Getgems Code\n');
    console.log('═══════════════════════════════════════════════════════════════');

    const MNEMONIC = process.env.MNEMONIC;
    const TONCENTER_API_KEY = process.env.TONCENTER_API_KEY;
    const NETWORK = process.env.NETWORK || 'testnet';

    if (!MNEMONIC) {
        console.error('❌ MNEMONIC not set in .env');
        process.exit(1);
    }

    // Parse codes
    const nftItemCode = Cell.fromBoc(Buffer.from(GETGEMS_NFT_ITEM_CODE_HEX, 'hex'))[0];
    const collectionCode = Cell.fromBoc(Buffer.from(GETGEMS_COLLECTION_CODE_HEX, 'hex'))[0];

    console.log(`📦 NFT Item code hash: ${nftItemCode.hash().toString('hex')}`);
    console.log(`📦 Collection code hash: ${collectionCode.hash().toString('hex')}\n`);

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
    
    const balance = await walletContract.getBalance();
    console.log(`💰 Balance: ${Number(balance) / 1e9} TON\n`);

    // Build collection content (offchain)
    const collectionContentUrl = process.env.COLLECTION_CONTENT_URL || 'https://nahuy.online/nft/og/collection.json';
    const collectionContent = beginCell()
        .storeUint(1, 8) // offchain marker
        .storeStringTail(collectionContentUrl)
        .endCell();

    // Build royalty (5%)
    const royalty = beginCell()
        .storeUint(50, 16)   // numerator
        .storeUint(1000, 16) // denominator (5% = 50/1000)
        .storeAddress(wallet.address)
        .endCell();

    // Collection data layout (getgems format):
    // owner_address, next_item_index, content (ref), nft_item_code (ref), royalty_params (ref)
    const collectionData = beginCell()
        .storeAddress(wallet.address)
        .storeUint(0, 64)            // next_item_index = 0
        .storeRef(collectionContent) // content
        .storeRef(nftItemCode)       // nft_item_code
        .storeRef(royalty)           // royalty_params
        .endCell();

    // Calculate collection address
    const collectionAddress = contractAddress(0, { code: collectionCode, data: collectionData });
    console.log(`📍 Collection Address: ${collectionAddress.toString({ testOnly: NETWORK === 'testnet' })}\n`);

    // Check if already deployed
    try {
        const state = await client.getContractState(collectionAddress);
        if (state.state === 'active') {
            console.log('✅ Collection already deployed!\n');
            console.log(`COLLECTION_ADDRESS=${collectionAddress.toString()}\n`);
            return;
        }
    } catch (e) {}

    console.log('🚀 Deploying collection...');
    const seqno = await walletContract.getSeqno();
    console.log(`   Seqno: ${seqno}`);

    await walletContract.sendTransfer({
        seqno,
        secretKey: keyPair.secretKey,
        messages: [internal({
            to: collectionAddress,
            value: toNano('0.1'),
            init: { code: collectionCode, data: collectionData },
            body: beginCell().endCell()
        })]
    });

    console.log('   ✅ Transaction sent! Waiting for confirmation...\n');

    // Wait for deployment
    for (let i = 0; i < 30; i++) {
        await sleep(3000);
        try {
            const state = await client.getContractState(collectionAddress);
            if (state.state === 'active') {
                console.log('═══════════════════════════════════════════════════════════════');
                console.log('✅ COLLECTION DEPLOYED SUCCESSFULLY!\n');
                console.log(`   Collection: ${collectionAddress.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log(`   Owner: ${wallet.address.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log(`   Content: ${collectionContentUrl}`);
                console.log('\n   Add to .env:');
                console.log(`   COLLECTION_ADDRESS=${collectionAddress.toString()}`);
                console.log('═══════════════════════════════════════════════════════════════\n');
                return;
            }
        } catch (e) {}
        process.stdout.write(`   Waiting... (${i+1}/30)\r`);
    }

    console.log('\n⚠️ Deployment timeout - check transaction status');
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
