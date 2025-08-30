// Here we export some useful types and functions for interacting with the Anchor program.
import { address } from 'gill'
import { SolanaClusterId } from '@wallet-ui/react'
import { VOTE_PROGRAM_ADDRESS } from './client/js'
import VoteIDL from '../target/idl/vote.json'

// Re-export the generated IDL and type
export { VoteIDL }

// This is a helper function to get the program ID for the Vote program depending on the cluster.
export function getVoteProgramId(cluster: SolanaClusterId) {
  switch (cluster) {
    case 'solana:devnet':
    case 'solana:testnet':
      // This is the program ID for the Vote program on devnet and testnet.
      return address('6z68wfurCMYkZG51s1Et9BJEd9nJGUusjHXNt4dGbNNF')
    case 'solana:mainnet':
    default:
      return VOTE_PROGRAM_ADDRESS
  }
}

export * from './client/js'
