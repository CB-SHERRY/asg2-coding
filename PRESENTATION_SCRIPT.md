# KindChain — 3-Minute HCI Presentation Script / 3 分钟 HCI 展示讲稿

> Course: **Human-Computer Interaction (HCI)**
> Audience: HCI classmates & instructor
> Speaker role: I contributed the **code implementation** — bringing the interaction design into a working artefact.
> 讲者身份：我负责代码实现，把交互设计落地为可运行的原型。

---

## 🇬🇧 English Version (~450 words · ~3 minutes)

### [0:00 – 0:25] · Hook · The HCI Problem We Framed

Hi everyone. From an HCI perspective, most volunteer apps fail at one specific moment: **the feedback gap between action and meaning.** A student signs up, the app says "OK", and nothing acknowledges that a real human just committed a real hour of their life.

So we framed our HCI problem this way: **How do we design an interaction loop where every action produces immediate, multi-channel feedback that reinforces the user's identity as a volunteer?**

Our answer is KindChain.

*(拿起手机)*

### [0:25 – 0:55] · Design Principles · Grounded in HCI Theory

Three HCI principles drove our decisions:

**One — Nielsen's "Visibility of System Status."** Every user action must produce visible, immediate response. That's why we have real-time progress bars, live leaderboard highlighting, and voice confirmation on Join.

**Two — Multi-modal feedback (Norman's Interaction Model).** We don't just show — we *speak* and *sound*. The Join action triggers a **SpeechSynthesis voice message**; badge unlock triggers a **Web Audio chime**. Visual + auditory redundancy makes the moment memorable and inclusive.

**Three — WCAG 2.1 AA accessibility as a baseline, not an afterthought.** All colour combinations exceed 4.5:1 contrast, all touch targets are ≥ 44×44px, focus states are visible, and every interactive element has an aria-label.

### [0:55 – 2:10] · Interaction Walkthrough · Where HCI Choices Meet the User

*(切 Home)*

**Home screen.** We used **progressive disclosure** — a search bar, three filter chips, and only two content sections at a time. The horizontal carousel with dot indicators uses **spatial mapping** (Fitts's Law: cards big enough to hit; dots signal "there's more").

*(点卡 → Detail)*

**Detail screen.** Information is **chunked** into a 2×2 grid (Time · Location · Vacancy · Scope) — respecting Miller's 7±2 rule. One primary CTA — "Join Activity" — has the highest visual weight, following the **principle of a single dominant affordance.**

*(按 Join，播放语音)*

**The feedback moment.** Watch what happens the instant they tap: *(voice plays)* the app **speaks** the confirmation. This is **closed-loop feedback in three channels** — visual (status message), auditory (voice), and haptic-like (a modal celebration). This is the emotional core of our HCI design.

*(切 Profile)*

**Profile screen — the identity mirror.** From an HCI standpoint, this screen is a **reflective surface**: the user sees themselves as a **ranked volunteer** (Leaderboard), a **committed contributor** (dual progress bars), a **historical actor** (dynamic history), and a **recognised member** (Certificates and 4-tier Badges). The interaction cost is minimal — one tap opens each modal — but the **cognitive reward** is high.

### [2:10 – 2:40] · Usability Safeguards

We built in HCI safeguards:

- **Error prevention** — Logout asks for confirmation (Nielsen H5).
- **User control & freedom** — every modal has a Close button, back arrows on Detail.
- **Consistency** — one visual language, one font pair, one motion timing across all three screens.
- **Recognition over recall** — icons in bottom nav have aria-labels; badges show name, not just icons.
- **State persistence** via localStorage — so returning users are recognised, not reset.

### [2:40 – 3:00] · Closing

In HCI, we say a good interface is **invisible** — the user thinks about what they're doing, not the tool. KindChain aims for a stronger version: an interface that **reflects** back to the user who they are becoming, so the tool becomes part of their identity, not a barrier to it.

Thank you.

---

## 🇨🇳 中文讲稿（约 560 字 · 约 3 分钟）

### [0:00 – 0:25] · 破题 · 我们定义的 HCI 问题

大家好。从 HCI 的视角看，大部分志愿 App 都失败在**同一个时刻**：**"行为"和"意义"之间的反馈断层**。学生报了名，App 只说了句"OK"，没有任何东西告诉这个真实的人——他刚刚交付了一小时真实的生命。

所以我们把 HCI 问题这样定义：**如何设计一个交互闭环，让每一次操作都产生即时、多通道的反馈，从而强化用户"我是一个志愿者"的身份认同？**

我们的回答就是 KindChain。

*(拿起手机)*

### [0:25 – 0:55] · 设计原则 · 建立在 HCI 理论之上

有三条 HCI 原则驱动了我们的所有决策：

**第一，Nielsen 启发式的"系统状态可见性"**——用户每一次操作都必须得到可见的即时反馈。这就是为什么我们有实时进度条、Leaderboard 中当前用户的高亮、以及 Join 时的语音确认。

**第二，Norman 交互模型的多通道反馈**——我们不只"给你看"，还"对你说"、"给你响"。Join 行为触发 **SpeechSynthesis 语音**；徽章解锁触发 **Web Audio 提示音**。视觉+听觉的冗余，让这个瞬间既难忘又包容。

**第三，WCAG 2.1 AA 可访问性——是底线，不是补丁**。所有配色对比度超过 4.5:1，所有点击目标 ≥ 44×44px，focus 态可见，每个交互元素都有 aria-label。

### [0:55 – 2:10] · 交互演示 · HCI 决策落到用户手里

*(切 Home)*

**首页。**我们用了**渐进式披露**——顶部搜索框、三个筛选 chip，一屏只呈现两个内容区。横向 carousel 加圆点指示器，用**空间映射**（Fitts 定律：卡片够大易点，圆点告诉你"还有更多"）。

*(点卡 → Detail)*

**详情页。**信息被**分块**成 2×2 网格（时间·地点·名额·内容）——遵守 Miller 7±2 原则。只有一个主 CTA —— "Join Activity"，视觉权重最高，遵循**单一主导 affordance 原则**。

*(按 Join，播放语音)*

**反馈瞬间。**注意看点击的这一刻：*(播语音)* App **"说话"**给你听。这是**三通道闭环反馈**——视觉（状态消息）、听觉（语音）、"类触觉"（modal 庆祝弹窗）。这就是我们 HCI 设计的情感内核。

*(切 Profile)*

**个人页——身份的镜子。**从 HCI 角度看，这一屏是**反射界面**：用户看到自己是**有排名的志愿者**（Leaderboard）、**持续的贡献者**（双进度条）、**历史的行动者**（动态历史）、**被认可的成员**（证书和 4 级 Badge）。**交互成本极低**——每个 modal 一次点击——但**认知回报极高**。

### [2:10 – 2:40] · 可用性保障

我们内置了 HCI 安全网：

- **错误预防**——Logout 有二次确认（Nielsen H5）
- **用户控制与自由**——每个 modal 都有 Close，Detail 页有返回箭头
- **一致性**——三屏共享一套视觉语言、一对字体、一致的运动时序
- **识别优于回忆**——底部导航图标都有 aria-label；徽章显示名字而不只是图标
- **状态持久化**——localStorage 让回归用户"被记得"，而不是"被重置"

### [2:40 – 3:00] · 收尾

HCI 里我们常说，好的界面是**"隐形的"**——用户想的是"我在做什么"，不是"我在用什么工具"。KindChain 想更进一步：让界面**反射**用户"正在成为一个什么样的人"，让工具**成为身份的一部分**，而不是通向身份的障碍。

谢谢大家。

---

## 📋 演示动线 · HCI 亮点对应表

| 时间点 | 演示动作 | 对应 HCI 概念（讲的时候不用念出来） |
|---|---|---|
| 0:25 | 手机屏亮起，停在 Home | Fitts' Law · 空间映射 |
| 0:55 | 划过搜索/chip/carousel | Progressive disclosure |
| 1:10 | 点卡进 Detail | Recognition over recall |
| 1:30 | 按 Join Activity（**音量开够**） | **三通道反馈闭环**（视/听/庆祝）|
| 1:45 | 徽章弹窗 → Continue | Nielsen H1 系统状态可见 |
| 2:00 | 底部 nav 点 profile | 一致性 |
| 2:10 | 点 Leaderboard，看到自己高亮 | Social presence · 身份反射 |
| 2:20 | 点 "+RM10 Donate"，进度动 | Immediate feedback |
| 2:30 | 点 Certificate → 证书 modal | Recognition · 情感 UX |
| 2:40 | 关闭 modal → 讲收尾 | User control (Nielsen H3) |

## 🎤 讲者 Tips（HCI 语境）

1. **不要念 Nielsen 每一条启发式**——只提触发听众"哦对"的那 2-3 条（H1 系统状态、H5 错误预防、H3 用户控制）
2. **"多通道反馈"是主线**——反复提 2-3 次，让老师抓得住你的 HCI 主张
3. **"身份镜子 identity mirror"这个隐喻**——收尾时慢慢说，这是全稿最有 HCI 味的原创表达
4. **音量测试！**——Join 语音是全场唯一听觉证据，没有就废了半个论点
5. **收尾那句**——"让工具成为身份的一部分，而不是通向身份的障碍 / becomes part of their identity, not a barrier to it"——**慢、重、停 1 秒 → 谢谢**

## 🧠 Q&A 预案（老师可能追问）

**Q1: How did you evaluate the usability?**
A: We ran keyboard-only navigation and screen-reader smoke tests during development. Formal usability testing with 5 users using think-aloud protocol is our next step.

**Q2: Why HTML/CSS/JS, no framework?**
A: HCI-wise, the medium doesn't matter — user experience does. Choosing no framework means faster load, no dependency risk, and every interaction is directly attributable to a specific line of code we can point to.

**Q3: What HCI principle did you almost violate?**
A: The horizontal carousel — some users might miss that it scrolls. We added dot indicators specifically to signal affordance. It's a good example of Norman's "perceived affordance vs actual affordance" gap.

**Q4: How does this scale to 1000 activities?**
A: Progressive disclosure again — filters + search prevent cognitive overload. localStorage would be replaced by a backend, but the interaction pattern stays.
