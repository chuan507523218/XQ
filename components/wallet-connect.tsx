"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

declare global {
  interface Window {
    ethereum?: any
    okxwallet?: any
  }
}

const X_LAYER_MAINNET = {
  chainId: "0xC4", // 196 in hex
  chainName: "X Layer Mainnet",
  nativeCurrency: {
    name: "OKB",
    symbol: "OKB",
    decimals: 18,
  },
  rpcUrls: ["https://rpc.xlayer.tech"],
  blockExplorerUrls: ["https://www.oklink.com/xlayer"],
}

export function WalletConnect() {
  const [isConnected, setIsConnected] = useState(false)
  const [account, setAccount] = useState<string>("")
  const [isConnecting, setIsConnecting] = useState(false)

  const connectWallet = async (walletType: "metamask" | "okx") => {
    setIsConnecting(true)

    try {
      let provider

      if (walletType === "metamask") {
        if (!window.ethereum) {
          alert("MetaMask is not installed!")
          return
        }
        provider = window.ethereum
      } else if (walletType === "okx") {
        if (!window.okxwallet) {
          alert("OKX Wallet is not installed!")
          return
        }
        provider = window.okxwallet
      }

      // Request account access
      const accounts = await provider.request({
        method: "eth_requestAccounts",
      })

      // Switch to X Layer Mainnet
      try {
        await provider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: X_LAYER_MAINNET.chainId }],
        })
      } catch (switchError: any) {
        // Chain not added, try to add it
        if (switchError.code === 4902) {
          await provider.request({
            method: "wallet_addEthereumChain",
            params: [X_LAYER_MAINNET],
          })
        } else {
          throw switchError
        }
      }

      setAccount(accounts[0])
      setIsConnected(true)
    } catch (error) {
      console.error("Failed to connect wallet:", error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setAccount("")
  }

  if (isConnected) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-white/80 text-sm">
          {account.slice(0, 6)}...{account.slice(-4)}
        </span>
        <Button
          onClick={disconnectWallet}
          variant="outline"
          size="sm"
          className="bg-black/40 border-white/30 text-white hover:bg-black/60"
        >
          Disconnect
        </Button>
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          disabled={isConnecting}
          variant="outline"
          size="sm"
          className="bg-black/40 border-white/30 text-white hover:bg-black/60"
        >
          {isConnecting ? "Connecting..." : "Connect Wallet"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="bg-black/80 border-white/20 backdrop-blur-sm">
        <DropdownMenuItem
          onClick={() => connectWallet("metamask")}
          className="text-white hover:bg-white/10 cursor-pointer"
        >
          MetaMask
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => connectWallet("okx")} className="text-white hover:bg-white/10 cursor-pointer">
          OKX Wallet
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
