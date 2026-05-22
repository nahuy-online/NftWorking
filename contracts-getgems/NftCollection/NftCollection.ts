import {
  type Address,
  type Cell,
  type ContractProvider,
  type Transaction,
  type Sender,
  type ExternalAddress,
  SendMode,
  beginCell,
  contractAddress
} from 'ton-core'
import { StandardNftCollectionRoyalty } from '../../standard/StandardNftCollectionRoyalty'
import { isEligibleTransaction } from '../../utils/isEligibleTransaction'
import { type Maybe } from 'ton-core/dist/utils/maybe'
import { base64ToCodeCell } from '../../utils/base64ToCodeCell'
import { type Send } from '../../utils/send'
import { nftCollectionCode } from './nftCollectionCode'
import { type FullContentConfig, storeFullContentConfig } from '../../content/config'

export type NftCollectionData = {
  ownerAddress: Address
  nextItemIndex: number | bigint
  collectionContent: FullContentConfig
  commonContent: FullContentConfig
  nftItemCode: Cell
  royaltyParams: RoyaltyParams
}

export type RoyaltyParams = {
  royaltyFactor: number
  royaltyBase: number
  royaltyAddress: Address
}

export type NftMintFromTransaction = {
  queryId: number
  from?: Address | Maybe<ExternalAddress>
  to?: Address | Maybe<ExternalAddress>
  itemIndex: number
  passAmount: bigint
  nftItemMessage: Cell
}

export type OwnershipTransferFromTransaction = {
  queryId: number
  oldOwner?: Address | Maybe<ExternalAddress>
  newOwner: Address
}

const OP_CODES = {
  mint: 1,
  batchMint: 2,
  changeOwner: 3
}

/**
 * Class representing a Non-Fungible Token (NFT) collection contract
 */
export class NftCollection extends StandardNftCollectionRoyalty {
  static code = base64ToCodeCell(nftCollectionCode)

  /**
   * Builds the data cell for an NFT collection
   * @param data - The data for the NFT collection
   * @returns A cell containing the data for the NFT collection
   */
  static buildDataCell (data: NftCollectionData): Cell {
    const collectionContent = beginCell()
      .store(storeFullContentConfig(data.collectionContent))
      .endCell()

    const commonContent = beginCell()
      .store(storeFullContentConfig(data.commonContent))
      .endCell()

    const content = beginCell()
      .storeRef(collectionContent)
      .storeRef(commonContent)
      .endCell()

    const royalty = beginCell()
      .storeUint(data.royaltyParams.royaltyFactor, 16)
      .storeUint(data.royaltyParams.royaltyBase, 16)
      .storeAddress(data.royaltyParams.royaltyAddress)
      .endCell()

    return beginCell()
      .storeAddress(data.ownerAddress)
      .storeUint(data.nextItemIndex, 64)
      .storeRef(content)
      .storeRef(data.nftItemCode)
      .storeRef(royalty)
      .endCell()
  }

  /**
   * Creates an `NftCollection` instance from an address
   * @param address - The address to create from
   * @returns A new `NftCollection` instance
   */
  static createFromAddress (address: Address): NftCollection {
    return new NftCollection(address)
  }

  /**
   * Creates an `NftCollection` instance from a configuration object
   * @param config - The configuration data for the NFT collection
   * @param workchain - The workchain ID (default is 0)
   * @returns A new `NftCollection` instance
   */
  static async createFromConfig (config: NftCollectionData, workchain = 0): Promise<NftCollection> {
    const data = this.buildDataCell(config)
    const address = contractAddress(workchain, { code: this.code, data })
    return new NftCollection(address, { code: this.code, data })
  }

  /**
   * Sends a deploy command to the contract
   * @param provider - The contract provider
   * @param via - The sender of the deploy command
   * @param value - The value to send with the command
   */
  async sendDeploy (provider: ContractProvider, via: Sender, value: bigint): Promise<void> {
    await provider.internal(via, { value, body: beginCell().endCell() })
  }

  /**
   * Sends a mint command to the contract
   * @param provider - The contract provider
   * @param via - The sender of the mint command
   * @param params - The parameters for the mint command
   */
  async sendMint (provider: ContractProvider, via: Sender, params: Send & {
    passAmount: bigint
    itemIndex: number
    itemOwnerAddress: Address
    itemContent: string
  }): Promise<void> {
    const itemContent = beginCell()
      .storeBuffer(Buffer.from(params.itemContent))
      .endCell()

    const nftItemMessage = beginCell()
      .storeAddress(params.itemOwnerAddress)
      .storeRef(itemContent)
      .endCell()

    await provider.internal(via, {
      value: params.value,
      body: beginCell()
        .storeUint(1, 32)
        .storeUint(params.queryId, 64)
        .storeUint(params.itemIndex, 64)
        .storeCoins(params.passAmount)
        .storeRef(nftItemMessage)
        .endCell(),
      sendMode: SendMode.PAY_GAS_SEPARATELY
    })
  }

  /**
   * Sends a change owner command to the contract
   * @param provider - The contract provider
   * @param via - The sender of the change owner command
   * @param params - The parameters for the change owner command
   */
  async sendChangeOwner (provider: ContractProvider, via: Sender, params: Send & {
    newOwner: Address
  }): Promise<void> {
    await provider.internal(via, {
      value: params.value,
      body: beginCell()
        .storeUint(OP_CODES.changeOwner, 32)
        .storeUint(params.queryId, 64)
        .storeAddress(params.newOwner)
        .endCell(),
      sendMode: SendMode.PAY_GAS_SEPARATELY
    })
  }

  /**
   * Parses a mint transaction
   * @param tx - The transaction to parse
   * @returns The parsed mint transaction, or undefined if parsing failed
   */
  static parseMint (tx: Transaction): NftMintFromTransaction | undefined {
    try {
      const body = tx.inMessage?.body.beginParse()

      if (body === undefined)
        return undefined

      const op = body.loadUint(32)

      if (op !== OP_CODES.mint)
        return undefined

      if (!isEligibleTransaction(tx))
        return undefined

      return {
        queryId: body.loadUint(64),
        from: tx.inMessage?.info.src ?? undefined,
        to: tx.inMessage?.info.dest ?? undefined,
        itemIndex: body.loadUint(64),
        passAmount: body.loadCoins(),
        nftItemMessage: body.loadRef()
      }
    } catch (e) {
      return undefined
    }
  }

  /**
   * Parses an ownership transfer transaction
   * @param tx - The transaction to parse
   * @returns The parsed ownership transfer transaction, or undefined if parsing failed
   */
  static parseOwnershipTransfer (tx: Transaction): OwnershipTransferFromTransaction | undefined {
    try {
      const body = tx.inMessage?.body.beginParse()

      if (body === undefined)
        return undefined

      const op = body.loadUint(32)

      if (op !== OP_CODES.changeOwner)
        return undefined

      if (!isEligibleTransaction(tx)) {
        return undefined
      }

      return {
        queryId: body.loadUint(64),
        oldOwner: tx.inMessage?.info.src ?? undefined,
        newOwner: body.loadAddress()
      }
    } catch (e) {
      return undefined
    }
  }
}
