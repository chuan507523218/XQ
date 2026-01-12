"use client"

import { useEffect, useState } from "react"
import { ethers } from "ethers"

const contractAddress = "0xaF62E36A77f02a676b9b9F549a9b7419f2B17Ed9"
const abi = ["function TARGET_RAISE() view returns (uint256)", "function totalContributed() view returns (uint256)"]
const provider = new ethers.JsonRpcProvider("https://rpc.xlayer.tech")

export function PresaleProgress() {
  const [progress, setProgress] = useState(0)
  const [contributed, setContributed] = useState("0")
  const [target, setTarget] = useState("0")

  useEffect(() => {
    const contract = new ethers.Contract(contractAddress, abi, provider)

    async function fetchData() {
      const [targetRaise, totalContributed] = await Promise.all([contract.TARGET_RAISE(), contract.totalContributed()])

      const targetEth = ethers.formatEther(targetRaise)
      const contributedEth = ethers.formatEther(totalContributed)

      setTarget(targetEth)
      setContributed(contributedEth)

      // 计算百分比，限制最大 100%
      const percent = (Number(contributedEth) / Number(targetEth)) * 100
      setProgress(Math.min(percent, 100))
    }

    fetchData()

    // 每 2 秒更新一次
    const interval = setInterval(fetchData, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-6 bg-black/40 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Presale Progress</h2>

      {/* 进度条容器 */}
      <div className="w-80 bg-white/20 rounded-full h-4 shadow-inner backdrop-blur-sm">
        <div
          className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-500 shadow-lg"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* 数字显示 */}
      <p className="mt-4 text-white/90 font-mono text-center text-lg">
        <span className="text-green-400">{contributed}</span> / <span className="text-blue-400">{target}</span> OKB
        <span className="ml-2 text-white">({progress.toFixed(2)}%)</span>
      </p>
    </div>
  )
}
