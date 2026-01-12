"use client"

import { useEffect, useState } from "react"
import { ethers } from "ethers"

const contractAddress = "0xaF62E36A77f02a676b9b9F549a9b7419f2B17Ed9"
const abi = [
  "function TARGET_RAISE() view returns (uint256)",
  "function totalContributed() view returns (uint256)",
  "function totalSupply() view returns (uint256)",
]
const provider = new ethers.JsonRpcProvider("https://rpc.xlayer.tech")

export default function Dashboard() {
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
          targetRaise: ethers.formatEther(targetRaise),
          totalContributed: ethers.formatEther(totalContributed),
          totalSupply: ethers.formatUnits(totalSupply, 18),
        })
      } catch (err) {
        console.error("读取数据失败:", err)
      }
    }

    // 页面加载时执行一次
    fetchData()

    // 每 2 秒刷新一次
    const interval = setInterval(fetchData, 2000)

    // 页面卸载时清理定时器
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex gap-6 p-8 bg-gray-50 min-h-screen">
      <div className="flex-1 bg-white rounded-2xl shadow-md p-6 text-center">
        <h2 className="text-xl font-bold text-gray-700">TARGET RAISE</h2>
        <p className="text-2xl font-mono text-blue-600 mt-4">{data.targetRaise} OKB</p>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-md p-6 text-center">
        <h2 className="text-xl font-bold text-gray-700">Total Contributed</h2>
        <p className="text-2xl font-mono text-green-600 mt-4">{data.totalContributed} OKB</p>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-md p-6 text-center">
        <h2 className="text-xl font-bold text-gray-700">Total Supply</h2>
        <p className="text-2xl font-mono text-purple-600 mt-4">{data.totalSupply} TOKEN</p>
      </div>
    </div>
  )
}
