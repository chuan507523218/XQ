"use client"

import { GradientBackground } from "@/components/gradient-background"
import Image from "next/image"
import { Copy, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <GradientBackground />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-950/30 via-purple-900/20 to-blue-950/30" />

      <div className="fixed top-6 right-6 z-50 flex gap-4">
        <a
          href="https://x.com/LiFang50000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all hover:scale-110"
          aria-label="X (Twitter)"
        >
          <svg className="w-5 h-5 text-blue-100" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <a
          href="https://t.me/bscxueqiu"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all hover:scale-110"
          aria-label="Telegram"
        >
          <Send className="w-5 h-5 text-blue-100" />
        </a>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 pt-20 pb-32">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8 relative">
            <Image
              src="/images/logo.png"
              alt="雪球 Logo"
              width={200}
              height={200}
              className="animate-float drop-shadow-2xl"
            />
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-300 bg-clip-text text-transparent text-balance">
            🌙🌙🌙 万倍神币雪球
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl text-balance leading-relaxed">
            创新回购销毁机制 · 社区驱动增长 · 雪球越滚越大
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-lg px-8 py-6 rounded-xl shadow-2xl"
              asChild
            >
              <a
                href="https://pancakeswap.finance/swap?chain=bsc&outputCurrency=0x36F2FD027F5f27C59B8C6d64dF64bcC8E8C97777"
                target="_blank"
                rel="noopener noreferrer"
              >
                立即购买
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-blue-300/50 text-blue-100 hover:bg-blue-500/20 text-lg px-8 py-6 rounded-xl backdrop-blur-sm bg-transparent"
              asChild
            >
              <a
                href="https://dexscreener.com/bsc/0x8892138836eb5ec0f9c9e810efd19d542cf566b8"
                target="_blank"
                rel="noopener noreferrer"
              >
                查看图表
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Core Highlights */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">雪球核心亮点</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { title: "蝴蝶平台内盘发射", desc: "安全可靠的发射平台，公平透明的启动机制" },
            { title: "创新回购销毁机制", desc: "自动回购销毁系统，持续减少流通量" },
            { title: "百大社区共识", desc: "强大社区支持，共同推动项目发展" },
            { title: "蝴蝶官方明牌支持", desc: "官方背书保障，值得信赖的项目" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all hover:scale-105"
            >
              <h3 className="text-xl font-bold text-blue-100 mb-3">{item.title}</h3>
              <p className="text-blue-200/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-white">雪球成长之旅</h2>
        <p className="text-xl text-center text-blue-100 mb-16 max-w-3xl mx-auto text-balance">
          从零开始，共同见证雪球从小到大的神奇历程。每一次交易，每一个持有者，都是推动雪球越滚越大的力量！
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center group">
            <div className="relative mb-6 transform transition-transform group-hover:scale-110">
              <Image src="/images/start.png" alt="开始啦" width={300} height={300} className="rounded-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-blue-100 mb-3">第一阶段：开始啦！</h3>
            <p className="text-blue-200/80 leading-relaxed">
              项目启动，社区集结。每个早期参与者都是推动雪球的先行者，一起开启这场激动人心的旅程。
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="relative mb-6 transform transition-transform group-hover:scale-110">
              <Image src="/images/cant-stop.png" alt="停不下来" width={300} height={300} className="rounded-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-purple-100 mb-3">第二阶段：停不下来！</h3>
            <p className="text-purple-200/80 leading-relaxed">
              回购销毁机制启动，价格开始上涨。社区热度飙升，交易量持续增长，雪球开始加速滚动！
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="relative mb-6 transform transition-transform group-hover:scale-110">
              <Image src="/images/so-tired.png" alt="好累啊" width={300} height={300} className="rounded-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-blue-100 mb-3">第三阶段：好累啊！</h3>
            <p className="text-blue-200/80 leading-relaxed">
              市场波动考验来临，但回购机制自动护盘。社区团结一致，共克时艰，底部不断抬高。
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="relative mb-6 transform transition-transform group-hover:scale-110">
              <Image src="/images/complete.png" alt="完成" width={300} height={300} className="rounded-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-purple-100 mb-3">第四阶段：完成！</h3>
            <p className="text-purple-200/80 leading-relaxed">
              雪球已经滚成巨球！持续的销毁让流通量越来越少，价值越来越高，早期参与者收获满满！
            </p>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-3xl p-8 border border-blue-300/30 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-blue-100 mb-4">雪球效应的秘密</h3>
          <p className="text-lg text-blue-100/90 text-center leading-relaxed">
            通过创新的自动回购销毁机制，每一笔交易的3%都会进入回购钱包。当钱包余额达到0.1
            BNB时，系统每分钟自动执行回购销毁。 价格下跌时自动护盘，价格上涨时持续拉升，形成正向螺旋上升的雪球效应！
          </p>
        </div>
      </section>

      {/* Community Building Section with Image */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src="/images/snowball-1.png"
              alt="社区共建雪球"
              width={600}
              height={600}
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white text-balance">团结协作 · 共建未来</h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              就像推雪球一样，每个社区成员的力量汇聚在一起，让雪球越滚越大。通过创新的回购销毁机制，持有者共享增长红利。
            </p>
            <p className="text-lg text-blue-200/80 leading-relaxed">
              3%滑点自动进入回购销毁钱包，每分钟自动做市商回购销毁，价格下跌时护盘，价格上涨时拉盘，形成正向循环。
            </p>
            <div className="pt-4">
              <h3 className="text-xl font-bold text-blue-100 mb-3">社区的力量</h3>
              <ul className="space-y-2 text-blue-200/90">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>百大社区联合推动，形成强大共识</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>每个持有者都是推动者，共享项目成长红利</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>透明的链上机制，可验证的回购销毁记录</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mechanism Section with second image */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold text-white text-balance">创新回购销毁机制</h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-xl p-6 border border-blue-300/30">
                <h3 className="text-2xl font-bold text-blue-100 mb-3">滑点3% 进入回购销毁钱包</h3>
                <p className="text-blue-200/90 mb-3">当回购销毁钱包达到0.1BNB时，自动做市商每分钟回购销毁0.1BNB</p>
                <p className="text-sm text-blue-300/70">
                  所有回购操作完全自动化，无需人工干预，确保机制的公平性和持续性
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-md rounded-xl p-6 border border-purple-300/30">
                <h3 className="text-xl font-bold text-purple-100 mb-2">价格下跌时自动护盘销毁</h3>
                <h3 className="text-xl font-bold text-purple-100 mb-2">价格上涨时自动拉盘销毁</h3>
                <p className="text-purple-200/90 font-semibold mb-3">
                  销毁越来越多，流通越来越少，底部越来越高，雪球越滚越大！
                </p>
                <p className="text-sm text-purple-300/70">
                  这种机制创造了持续的买入压力，同时减少了抛压，形成健康的价格上升通道
                </p>
              </div>

              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-xl p-6 border border-blue-300/30">
                <h3 className="text-lg font-bold text-blue-100 mb-2">为什么雪球机制如此强大？</h3>
                <ul className="space-y-2 text-blue-200/90 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">✓</span>
                    <span>持续减少流通量，自然推动价格上涨</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">✓</span>
                    <span>自动护盘机制，抵御市场波动风险</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">✓</span>
                    <span>长期持有者获得最大收益，鼓励钻石手</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="relative order-1 md:order-2">
            <Image
              src="/images/snowball-2.png"
              alt="回购销毁机制"
              width={600}
              height={600}
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-white">里程碑奖励机制</h2>
        <p className="text-xl text-center text-blue-100 mb-16 max-w-3xl mx-auto text-balance">
          当交易量达到特定里程碑时，触发超级回购销毁模式，持续拉盘销毁，加速雪球滚动！
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-blue-500/30 to-purple-600/30 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform">
            <div className="text-5xl font-bold text-blue-100 mb-4">400万</div>
            <div className="text-2xl text-blue-200 mb-2">美金交易量</div>
            <p className="text-blue-100/80 mb-4">
              连续拉盘销毁
              <br />
              <span className="text-3xl font-bold">24小时</span>
            </p>
            <p className="text-sm text-blue-200/60">达成后启动首个超级销毁周期，为价格突破奠定基础</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500/30 to-blue-600/30 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform">
            <div className="text-5xl font-bold text-purple-100 mb-4">800万</div>
            <div className="text-2xl text-purple-200 mb-2">美金交易量</div>
            <p className="text-purple-100/80 mb-4">
              连续拉盘销毁
              <br />
              <span className="text-3xl font-bold">48小时</span>
            </p>
            <p className="text-sm text-purple-200/60">进入加速增长阶段，销毁力度倍增，价格持续攀升</p>
          </div>

          <div className="bg-gradient-to-br from-blue-600/30 to-purple-500/30 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform">
            <div className="text-5xl font-bold text-blue-100 mb-4">1600万</div>
            <div className="text-2xl text-blue-200 mb-2">美金交易量</div>
            <p className="text-blue-100/80 mb-4">
              连续拉盘销毁
              <br />
              <span className="text-3xl font-bold">4天</span>
            </p>
            <p className="text-sm text-blue-200/60">终极里程碑，开启超级销毁模式，冲击新的价格高度</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-blue-100/80 max-w-2xl mx-auto">
            每个里程碑的达成都意味着更强的社区共识和更大的销毁力度。越早参与，越能享受到完整的里程碑奖励周期！
          </p>
        </div>
      </section>

      {/* Contract Addresses */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">合约地址</h2>

          <div className="space-y-6">
            <ContractCard title="雪球合约地址" address="0x36f2fd027f5f27c59b8c6d64df64bcc8e8c97777" />

            <ContractCard title="沉淀资金地址" address="0xbb8178f6B656900DA2eC639caf2eFD25aE34D3FA" />

            <ContractCard title="0.1 BNB 回购地址" address="0x9c8d88b8269862329f100416a223b7712b40751b" />

            <ContractCard title="黑洞地址" address="0x000000000000000000000000000000000000dead" />
          </div>

          <div className="mt-8 bg-blue-500/10 backdrop-blur-sm rounded-xl p-6 border border-blue-300/20">
            <p className="text-center text-blue-100/70 text-sm">
              所有合约地址均已通过审计，可在 BSCScan 上查看完整的交易记录和回购销毁历史
            </p>
          </div>
        </div>
      </section>

      {/* Community Channels Section */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">雪球社区渠道</h2>

          <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-blue-100 mb-4">QQ交流群</h3>
                <div className="space-y-3">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200">QQ 3群</span>
                      <span className="text-blue-100 font-mono">1078219891</span>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200">QQ 4群</span>
                      <span className="text-blue-100 font-mono">589696466</span>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200">QQ 5群</span>
                      <span className="text-blue-100 font-mono">1072389994</span>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200">QQ 6群</span>
                      <span className="text-blue-100 font-mono">1012549400</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-purple-100 mb-4">在线会议</h3>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                  <div className="text-center">
                    <div className="text-purple-200 mb-2">腾讯会议</div>
                    <div className="text-3xl font-bold text-purple-100 font-mono">172-165-975</div>
                  </div>
                </div>

                <div className="mt-6 text-center text-blue-200/70 text-sm">
                  <p>加入社区，与千万持币者一起</p>
                  <p>见证雪球越滚越大！</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 backdrop-blur-md">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="雪球" width={40} height={40} />
              <span className="text-xl font-bold text-blue-100">雪球 SNOWBALL</span>
            </div>

            <div className="text-center md:text-right text-blue-200/60">
              <p>BSC 链上创新代币</p>
              <p className="text-sm">社区驱动 · 公平发射 · 持续回购销毁</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

function ContractCard({ title, address }: { title: string; address: string }) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(address)
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all">
      <h3 className="text-lg font-semibold text-blue-100 mb-3">{title}</h3>
      <div className="flex items-center gap-3 flex-wrap">
        <code className="flex-1 text-sm md:text-base text-blue-200 bg-black/30 px-4 py-3 rounded-lg font-mono break-all">
          {address}
        </code>
        <Button
          size="sm"
          variant="outline"
          onClick={copyToClipboard}
          className="border-blue-300/50 text-blue-100 hover:bg-blue-500/20 bg-transparent"
        >
          <Copy className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
