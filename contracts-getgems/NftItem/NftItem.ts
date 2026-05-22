import { type Address, beginCell, Cell, type ContractProvider, type Sender, SendMode, contractAddress } from 'ton-core'
import { StandardNftItemRoyalty } from '../../standard/StandardNftItemRoyalty'
import { nftItemCode } from './nftItemCode'

/**
* Class representing a Non-Fungible Token (NFT) Item.
* This class extends the NftItemRoyalty class.
*/
export class NftItem extends StandardNftItemRoyalty {
  static code = Cell.fromBoc(Buffer.from(nftItemCode, 'base64'))[0]

  /**
     * Builds the data cell for an NFT item.
     * @param data - The data for the NFT item.
     * @returns A cell containing the data for the NFT item.
     */
  static buildDataCell (data: NftItemData) {
    const dataCell = beginCell()

    const contentCell = beginCell()
    // contentCell.bits.writeString(data.content)
    contentCell.storeBuffer(Buffer.from(data.content))

    dataCell.storeUint(data.index, 64)
    dataCell.storeAddress(data.collectionAddress)
    dataCell.storeAddress(data.ownerAddress)
    dataCell.storeRef(contentCell)

    return dataCell.endCell()
  }

  /**
     * Creates an NftItem instance from an address.
     * @param address - The address to create from.
     * @returns A new NftItem instance.
     */
  static createFromAddress (
    address: Address
  ) {
    return new NftItem(
      address
    )
  }

  /**
     * Creates an NftItem instance from a configuration object.
     * @param config - The configuration data for the NFT item.
     * @param workchain - The workchain ID (default is 0).
     * @returns A new NftItem instance.
     */
  static async createFromConfig (
    config: NftItemData,
    workchain = 0
  ) {
    const data = this.buildDataCell(config)
    const address = contractAddress(
      workchain,
      {
        code: this.code,
        data
      }
    )

    return new NftItem(
      address,
      {
        code: this.code,
        data
      }
    )
  }

  /**
     * Sends a deploy command to the contract.
     * @param provider - The contract provider.
     * @param via - The sender of the deploy command.
     * @param value - The value to send with the command.
     */
  async sendDeploy (provider: ContractProvider, via: Sender, value: bigint) {
    await provider.internal(via, {
      value,
      body: beginCell().endCell()
    })
  }

  /**
     * Sends a command to transfer editorship of the NFT item.
     * @param provider - The contract provider.
     * @param via - The sender of the command.
     * @param params - Parameters for the operation, including the value, queryId, new editor address, response address, and forward amount.
     */
  async sendTransferEditorship (provider: ContractProvider, via: Sender, params: {
    value: bigint
    queryId?: number
    newEditor: Address
    responseTo: Address | null
    forwardAmount?: bigint
  }) {
    await provider.internal(via, {
      value: params.value,
      body: beginCell()
        .storeUint(0x1c04412a, 32)
        .storeUint(params.queryId || 0, 64)
        .storeAddress(params.newEditor)
        .storeAddress(params.responseTo)
        .storeBit(false)
        .storeCoins(params.forwardAmount || 0)
        .storeBit(false)
        .endCell(),
      sendMode: SendMode.PAY_GAS_SEPARATELY
    })
  }
}

/**
 * Type definition for the data of an NFT item.
 */
export type NftItemData = {
  index: number
  collectionAddress: Address | null
  ownerAddress: Address
  content: string
}
