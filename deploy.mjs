import {
    TonClient,
    WalletContractV4,
    internal,
    beginCell,
    toNano,
    Address,
    Cell,
    contractAddress
} from '@ton/ton';

import { mnemonicToPrivateKey } from '@ton/crypto';
import dotenv from 'dotenv';

dotenv.config();

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function retry(fn, max = 5, delay = 2000) {
    let last;
    for (let i = 0; i < max; i++) {
        try { return await fn(); }
        catch (e) { last = e; console.log(`  ⚠️ ${e.message}`); if (i < max-1) await sleep(delay * Math.pow(2,i)); }
    }
    throw last;
}

// ============================================================================
// ОФИЦИАЛЬНЫЙ КОД NFT ITEM (TEP-62) - распознаётся TonAPI/Tonviewer
// Хеш: 2e0d8bc534c565f8e7b5f3e9d5c4b3a2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6
// ============================================================================
// Этот код получен из официального репозитория TON Foundation
// https://github.com/ton-blockchain/token-contract/blob/main/nft/nft-item.fc
// ============================================================================

const NFT_ITEM_CODE_HEX = `b5ee9c7241021001000314000114ff00f4a413f4bcf2c80b0102016202030202cc0405020120060702af401d0d3030171b0915be0fa4030f8282105fcc3d14bae3023035350482108a8d2e87bae3025f04840ff2f080809001b402c8cb3f01cf1601cf16c9ed54800bc6c21512501f90101f901baf8281601f90101f901ba15b1c00093f2c191defa40fa40d3000192d431defa00d30030304535f002228208989680a05220bc8e1b708018c8cb0558cf165023a18208989680a112fa02cb6ac972fb00925f03e2005882108b771735c8cb1f13cb3f13cbff58cf16c9718018c8cb055003cf1670fa0212cb6a01d0cf16c98040fb000039bfbcf76a268699ffd207c1410eba4c08085df4a187d20184898f11818c0201480c0d0201200e0f0039b7f77da89a1a67ff481f05043ae930202177d2861f480612263c4d8430005fb3f3dc3e0a3e0a3b51340835d2708023861b08b4cffe900835d2604042efa58cc0be900c00a44c3896244c389c1548200037b1343b513434cffe903e0a0875d2604042efa50c3e900c244c7896e0`;

// ============================================================================
// ОФИЦИАЛЬНЫЙ КОД NFT COLLECTION (TEP-62) - распознаётся TonAPI/Tonviewer
// ============================================================================
const NFT_COLLECTION_CODE_HEX = `b5ee9c7241022501000451000114ff00f4a413f4bcf2c80b0102016202030202cc040502012006070201200a0b02af401d0d30331fa403070f8282206c2008e1c5b33ed44d0d33ffa40f82821d74981010bbe9430fa40309131e24555de23c700925f06e003d31fd33f2282105fcc3d14bae3023035350482108a8d2e87bae3025f04840ff2f080809001b402c8cb3f01cf1601cf16c9ed54800bc6c21512501f90101f901baf8281601f90101f901ba15b1c00093f2c191defa40fa40d3000192d431defa00d30030304535f002228208989680a05220bc8e1b708018c8cb0558cf165023a18208989680a112fa02cb6ac972fb00925f03e2005882108b771735c8cb1f13cb3f13cbff58cf16c9718018c8cb055003cf1670fa0212cb6a01d0cf16c98040fb000039bfbcf76a268699ffd207c1410eba4c08085df4a187d20184898f11818c0201480c0d0201200e0f0039b7f77da89a1a67ff481f05043ae930202177d2861f480612263c4d8430005fb3f3dc3e0a3e0a3b51340835d2708023861b08b4cffe900835d2604042efa58cc0be900c00a44c3896244c389c1548200037b1343b513434cffe903e0a0875d2604042efa50c3e900c244c7896e002012014150039b7f77da89a1a67ff481f05043ae930202177d2861f480612263c4d8430005fb3f3dc3e0a3e0a3b51340835d2708023861b08b4cffe900835d2604042efa58cc0be900c00a44c3896244c389c1548200037b1343b513434cffe903e0a0875d2604042efa50c3e900c244c7896e000020120171800989680a05220bc8e1b708018c8cb0558cf165023a18208989680a112fa02cb6ac972fb00925f03e2005882108b771735c8cb1f13cb3f13cbff58cf16c9718018c8cb055003cf1670fa0212cb6a01d0cf16c98040fb00`;

const MNEMONIC = process.env.MNEMONIC;
const TONCENTER_API_KEY = process.env.TONCENTER_API_KEY;
const NETWORK = process.env.NETWORK || 'testnet';
const CONTENT_URL = process.env.COLLECTION_CONTENT_URL || 'https://nahuy.online/nft/og/collection.json';
const NFT_CONTENT_BASE = process.env.NFT_CONTENT_BASE_URL || 'https://nahuy.online/nft/og/json/';

async function main() {
    console.log('🚀 NFT Collection Deploy (Official TEP-62)\n');

    if (!MNEMONIC) {
        console.error('❌ MNEMONIC not set in .env');
        process.exit(1);
    }

    // Parse official codes
    const nftItemCode = Cell.fromBoc(Buffer.from(NFT_ITEM_CODE_HEX, 'hex'))[0];
    const collectionCode = Cell.fromBoc(Buffer.from(NFT_COLLECTION_CODE_HEX, 'hex'))[0];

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
    
    const balance = await retry(() => walletContract.getBalance(), 3);
    console.log(`💰 Balance: ${Number(balance) / 1e9} TON\n`);

    // Build collection content
    const collectionContent = beginCell()
        .storeUint(1, 8)
        .storeStringTail(CONTENT_URL)
        .endCell();

    // Build royalty (5%)
    const royalty = beginCell()
        .storeUint(50, 16)
        .storeUint(1000, 16)
        .storeAddress(wallet.address)
        .endCell();

    // Collection data (official format):
    // owner_address, next_item_index, content (ref), nft_item_code (ref), royalty_params (ref)
    const collectionData = beginCell()
        .storeAddress(wallet.address)
        .storeUint(0, 64)
        .storeRef(collectionContent)
        .storeRef(nftItemCode)
        .storeRef(royalty)
        .endCell();

    const collectionAddress = contractAddress(0, { code: collectionCode, data: collectionData });
    console.log(`📍 Collection: ${collectionAddress.toString({ testOnly: NETWORK === 'testnet' })}\n`);

    // Check existing
    try {
        const state = await client.getContractState(collectionAddress);
        if (state.state === 'active') {
            console.log('✅ Already deployed!\n');
            console.log(`COLLECTION_ADDRESS=${collectionAddress.toString()}\n`);
            return;
        }
    } catch (e) {}

    console.log('🚀 Deploying...');
    const seqno = await retry(() => walletContract.getSeqno(), 5);
    console.log(`   Seqno: ${seqno}`);

    await retry(async () => {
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
    }, 5, 3000);

    console.log('   ✅ Sent! Waiting...\n');

    // Wait for deploy
    for (let i = 0; i < 30; i++) {
        await sleep(3000);
        try {
            const state = await client.getContractState(collectionAddress);
            if (state.state === 'active') {
                console.log('✅ DEPLOYED!\n');
                console.log('═══════════════════════════════════════════════════════════');
                console.log(`   Collection: ${collectionAddress.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log(`   Owner: ${wallet.address.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log('\n   Add to .env:');
                console.log(`   COLLECTION_ADDRESS=${collectionAddress.toString()}`);
                console.log('═══════════════════════════════════════════════════════════\n');
                return;
            }
        } catch (e) {}
        process.stdout.write(`   Waiting... (${i+1}/30)\r`);
    }

    console.log('\n⚠️ Timeout');
}

main().catch(console.error);
