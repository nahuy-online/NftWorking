import { compileFunc } from '@ton-community/func-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
    console.log('🔨 Compiling Getgems NFT contracts (combined)...\n');

    const contractsDir = path.join(__dirname, 'contracts-getgems');
    const buildDir = path.join(__dirname, 'build');

    if (!fs.existsSync(buildDir)) {
        fs.mkdirSync(buildDir, { recursive: true });
    }

    // Read combined NFT Item (stdlib + params + op-codes + nft-item without includes)
    const nftItemCombined = fs.readFileSync(path.join(contractsDir, 'NftItem', 'nft-item-combined.fc'), 'utf8');

    // Compile NFT Item
    console.log('📝 Compiling nft-item.fc...');
    const nftItemResult = await compileFunc({
        targets: ['nft-item-combined.fc'],
        sources: (srcPath) => {
            if (srcPath === 'nft-item-combined.fc') return nftItemCombined;
            return '';
        }
    });

    if (nftItemResult.status === 'error') {
        console.error('❌ Failed:', nftItemResult.message);
        process.exit(1);
    }

    const nftItemCell = Buffer.from(nftItemResult.codeBoc, 'base64');
    fs.writeFileSync(path.join(buildDir, 'nft-item.cell'), nftItemCell);
    console.log(`✅ nft-item.cell created (${nftItemCell.length} bytes)`);
    console.log(`   Hash: ${crypto.createHash('sha256').update(nftItemCell).digest('hex')}`);

    // Read combined NFT Collection
    const nftCollectionCombined = fs.readFileSync(path.join(contractsDir, 'NftCollection', 'nft-collection-combined.fc'), 'utf8');

    // Compile NFT Collection
    console.log('\n📝 Compiling nft-collection.fc...');
    const collectionResult = await compileFunc({
        targets: ['nft-collection-combined.fc'],
        sources: (srcPath) => {
            if (srcPath === 'nft-collection-combined.fc') return nftCollectionCombined;
            return '';
        }
    });

    if (collectionResult.status === 'error') {
        console.error('❌ Failed:', collectionResult.message);
        process.exit(1);
    }

    const collectionCell = Buffer.from(collectionResult.codeBoc, 'base64');
    fs.writeFileSync(path.join(buildDir, 'nft-collection.cell'), collectionCell);
    console.log(`✅ nft-collection.cell created (${collectionCell.length} bytes)`);
    console.log(`   Hash: ${crypto.createHash('sha256').update(collectionCell).digest('hex')}`);

    console.log('\n🎉 Compilation complete!\n');
}

main().catch(console.error);
