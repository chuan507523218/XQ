"use client"

import { useEffect, useState } from "react"
import { ethers } from "ethers"

// 代币合约地址
const contractAddress = "0xaF62E36A77f02a676b9b9F549a9b7419f2B17Ed9"

// 只需要用到的方法
const abi = [
  "function TARGET_RAISE() view returns (uint256)",
  "function totalContributed() view returns (uint256)",
  "function totalSupply() view returns (uint256)",
]

// RPC：OKX X Layer
const provider = new ethers.JsonRpcProvider("https://rpc.xlayer.tech")

export function Dashboard() {
  const [data, setData] = useState({
    targetRaise: "0",
    totalContributed: "0",
    totalSupply: "0",
  })

  useEffect(() => {
    const contract = new ethers.Contract(contractAddress, abi, provider)

    async function fetchData() {
      try {
        const [targetRaise, totalContributed, totalSupply] = await Promise.all([
          contract.TARGET_RAISE(),
          contract.totalContributed(),
          contract.totalSupply(),
        ])

        setData({
          targetRaise: ethers.formatEther(targetRaise), // 单位 OKB
          totalContributed: ethers.formatEther(totalContributed), // 单位 OKB
          totalSupply: ethers.formatUnits(totalSupply, 18), // 单位 Token
        })
      } catch (err) {
        console.error("读取数据失败:", err)
      }
    }

    fetchData()

    const interval = setInterval(fetchData, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex gap-6 p-8 w-full max-w-6xl">
      {/* Box 1 */}
      <div className="flex-1 bg-black/40 backdrop-blur-md rounded-2xl border border-white/30 shadow-xl p-6 text-center">
        <h2 className="text-xl font-bold text-white">TARGET RAISE</h2>
        <p className="text-2xl font-mono text-blue-200 mt-4">{data.targetRaise} OKB</p>
      </div>

      {/* Box 2 */}
      <div className="flex-1 bg-black/40 backdrop-blur-md rounded-2xl border border-white/30 shadow-xl p-6 text-center">
        <h2 className="text-xl font-bold text-white">Total Contributed</h2>
        <p className="text-2xl font-mono text-green-200 mt-4">{data.totalContributed} OKB</p>
      </div>

      {/* Box 3 */}
      <div className="flex-1 bg-black/40 backdrop-blur-md rounded-2xl border border-white/30 shadow-xl p-6 text-center">
        <h2 className="text-xl font-bold text-white">Total Supply</h2>
        <p className="text-2xl font-mono text-purple-200 mt-4">{data.totalSupply} TOKEN</p>
      </div>
    </div>
  )
}
