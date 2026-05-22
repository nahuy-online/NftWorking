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
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function retry(fn, max = 5, delay = 2000) {
    let last;
    for (let i = 0; i < max; i++) {
        try { return await fn(); }
        catch (e) { last = e; console.log(`  ⚠️ ${e.message}`); if (i < max-1) await sleep(delay * Math.pow(2,i)); }
    }
    throw last;
}

async function main() {
    console.log('🚀 NFT Collection Deploy (Lazy Mint Ready)\n');

    const MNEMONIC = process.env.MNEMONIC;
    const TONCENTER_API_KEY = process.env.TONCENTER_API_KEY;
    const NETWORK = process.env.NETWORK || 'testnet';
    const CONTENT_URL = process.env.COLLECTION_CONTENT_URL || 'https://nahuy.online/nft/og/json/collection.json';
    const NFT_CONTENT_BASE = process.env.NFT_CONTENT_BASE_URL || 'https://nahuy.online/nft/og/json/';

    if (!MNEMONIC) {
        console.error('❌ MNEMONIC not set in .env');
        process.exit(1);
    }

    // Load compiled contracts from .cell files
    const buildDir = path.join(__dirname, 'build');
    
    // Check if cell files exist
    if (!fs.existsSync(path.join(buildDir, 'nft-collection.cell'))) {
        console.error('❌ nft-collection.cell not found in build/');
        console.log('   Run: node compile.mjs first');
        process.exit(1);
    }

    const collectionCodeCell = Cell.fromBoc(fs.readFileSync(path.join(buildDir, 'nft-collection.cell')))[0];
    const nftItemCodeCell = Cell.fromBoc(fs.readFileSync(path.join(buildDir, 'nft-item.cell')))[0];

    console.log(`📦 NFT Item code hash: ${nftItemCodeCell.hash().toString('hex')}`);
    console.log(`📦 Collection code hash: ${collectionCodeCell.hash().toString('hex')}\n`);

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

    // Build collection content (offchain)
    // Format: 0x01 + url as string
    const collectionContent = beginCell()
        .storeUint(1, 8)
        .storeStringTail(CONTENT_URL)
        .endCell();

    // Build royalty params
    // numerator, denominator, address
    const royalty = beginCell()
        .storeUint(110, 16)      // 11% royalty
        .storeUint(1000, 16)
        .storeAddress(wallet.address)
        .endCell();

    // Collection data format (TEP-62):
    // owner_address:address, next_item_index:uint64, collection_content:^cell, nft_item_code:^cell, royalty_params:^cell
    const collectionData = beginCell()
        .storeAddress(wallet.address)
        .storeUint(0, 64)  // next_item_index = 0
        .storeRef(collectionContent)
        .storeRef(nftItemCodeCell)
        .storeRef(royalty)
        .endCell();

    const collectionAddr = contractAddress(0, { code: collectionCodeCell, data: collectionData });
    console.log(`📍 Collection Address: ${collectionAddr.toString({ testOnly: NETWORK === 'testnet' })}\n`);

    // Check if already deployed
    try {
        const state = await client.getContractState(collectionAddr);
        if (state.state === 'active') {
            console.log('✅ Collection already deployed!\n');
            console.log('═══════════════════════════════════════════════════════════');
            console.log(`   Collection: ${collectionAddr.toString({ testOnly: NETWORK === 'testnet' })}`);
            console.log(`   Owner: ${wallet.address.toString({ testOnly: NETWORK === 'testnet' })}`);
            console.log('\n   Add to .env:');
            console.log(`   COLLECTION_ADDRESS=${collectionAddr.toString()}`);
            console.log('═══════════════════════════════════════════════════════════\n');
            
            // Save to .env file
            const envPath = path.join(__dirname, '.env');
            let envContent = fs.readFileSync(envPath, 'utf8');
            
            if (!envContent.includes('COLLECTION_ADDRESS=')) {
                envContent += `\nCOLLECTION_ADDRESS=${collectionAddr.toString()}\n`;
                fs.writeFileSync(envPath, envContent);
                console.log('✅ COLLECTION_ADDRESS saved to .env\n');
            }
            
            return;
        }
    } catch (e) {}

    console.log('🚀 Deploying collection...');
    const seqno = await retry(() => walletContract.getSeqno(), 5);
    console.log(`   Seqno: ${seqno}`);

    await retry(async () => {
        await walletContract.sendTransfer({
            seqno,
            secretKey: keyPair.secretKey,
            messages: [internal({
                to: collectionAddr,
                value: toNano('0.1'),
                init: { code: collectionCodeCell, data: collectionData },
                body: beginCell().endCell()
            })]
        });
    }, 5, 3000);

    console.log('   ✅ Transaction sent! Waiting for confirmation...\n');

    // Wait for deployment
    for (let i = 0; i < 30; i++) {
        await sleep(3000);
        try {
            const state = await client.getContractState(collectionAddr);
            if (state.state === 'active') {
                console.log('✅ DEPLOYED SUCCESSFULLY!\n');
                console.log('═══════════════════════════════════════════════════════════');
                console.log(`   Collection: ${collectionAddr.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log(`   Owner: ${wallet.address.toString({ testOnly: NETWORK === 'testnet' })}`);
                console.log(`   Network: ${NETWORK}`);
                console.log('\n   View on Tonviewer:');
                console.log(`   https://${NETWORK === 'testnet' ? 'testnet.' : ''}tonviewer.com/${collectionAddr.toString()}`);
                console.log('\n   Add to .env:');
                console.log(`   COLLECTION_ADDRESS=${collectionAddr.toString()}`);
                console.log('═══════════════════════════════════════════════════════════\n');
                
                // Save to .env file
                const envPath = path.join(__dirname, '.env');
                let envContent = fs.readFileSync(envPath, 'utf8');
                
                if (!envContent.includes('COLLECTION_ADDRESS=')) {
                    envContent += `\nCOLLECTION_ADDRESS=${collectionAddr.toString()}\n`;
                    fs.writeFileSync(envPath, envContent);
                    console.log('✅ COLLECTION_ADDRESS saved to .env\n');
                }
                
                return;
            }
        } catch (e) {}
        process.stdout.write(`   Waiting... (${i+1}/30)\r`);
    }

    console.log('\n⚠️ Timeout - check transaction status manually');
}

main().catch(console.error);
