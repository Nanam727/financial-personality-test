export type PersonalityDimension = 'RT' | 'TH' | 'AM' | 'GO' | 'DP';

export type PersonalityType =
  | 'conservative'
  | 'balanced'
  | 'aggressive'
  | 'speculative'
  | 'retirement'
  | 'lifestyle'
  | 'learning'
  | 'follow_trend'
  | 'passive'
  | 'debt_pressure';

export interface PersonalityResult {
  dimensions: Record<PersonalityDimension, number>;
  primaryType: PersonalityType;
  secondaryType?: PersonalityType;
  timestamp: string;
}

export interface QuestionConfig {
  id: number;
  title: string;
  options: [string, string, string, string];
  dimensions: PersonalityDimension[];
  scores: [number, number, number, number];
}

export const PERSONALITY_STORAGE_KEY = 'financial_personality_result';

export const DIMENSION_LABELS: Record<PersonalityDimension, string> = {
  RT: '风险承受意愿',
  TH: '投资时间偏好',
  AM: '主动管理意愿',
  GO: '主要目标导向',
  DP: '当前财务压力',
};

export const PERSONALITY_TYPE_LABELS: Record<PersonalityType, string> = {
  conservative: '本金焊死师',
  balanced: '端水大师',
  aggressive: '时间合伙人',
  speculative: '风口冲浪人',
  retirement: '退休预备役',
  lifestyle: '快乐投资人',
  learning: '财报挖掘机',
  follow_trend: '抄作业选手',
  passive: '佛系养基人',
  debt_pressure: '上岸选手',
};

export const PERSONALITY_TYPE_CODES: Record<PersonalityType, string> = {
  conservative: 'SAFE',
  balanced: 'BAL',
  aggressive: 'TIME',
  speculative: 'SURF',
  retirement: 'FIRE',
  lifestyle: 'FUN',
  learning: 'DIG',
  follow_trend: 'COPY',
  passive: 'LIE',
  debt_pressure: 'UP',
};

export const PERSONALITY_TYPE_SHORT_DESCS: Record<PersonalityType, string> = {
  conservative: '本金比命重要，只碰银行理财、国债、货币基金',
  balanced: '风险收益两手抓，指数基金是本命',
  aggressive: '信奉长期主义，和时间做朋友赚复利',
  speculative: '追热点找机会，记得设好止损线',
  retirement: '目标早日退休，定投指数基金最省心',
  lifestyle: '赚钱为了开心，优先选能产生现金流的资产',
  learning: '靠知识赚钱，研究财报比追剧还上头',
  follow_trend: '跟着大家买，优先选简单透明的产品',
  passive: '买完就躺平，定投指数基金不用管',
  debt_pressure: '先还清高息债，轻装上阵再理财',
};

export const PERSONALITY_TYPE_DESCS: Record<PersonalityType, string> = {
  conservative: '你表面上是精打细算的理财小能手，实际上是把"本金不能动"刻进DNA的安全卫士。别人说什么十倍收益你都不为所动，看到"风险提示"四个字就自动后退三步。宁愿拿着银行那点蚊子腿利息，也绝不让自己的血汗钱面临一丝波动。\n\n你手机里永远躺着三个APP：银行、支付宝和微信，理财账户里只有货币基金和国债。朋友推荐的股票、基金你一概婉拒，连R2级别的理财都要犹豫三天。你不是不会赚钱，你只是太清楚守住已经拥有的，比什么都重要。毕竟，别人的暴富故事听听就好，自己的本金安全才是真的。',
  balanced: '你表面上是不偏不倚的理性投资者，实际上是理财界的顶级端水大师。别人疯狂追涨你不眼红，别人恐慌割肉你不跟风。永远把鸡蛋放在不同的篮子里，既不all in也不空仓。\n\n你的投资组合永远是三分固收、三分指数、三分混合，剩下一分留作备用金。涨了不会狂喜，跌了也不会焦虑，永远保持着不紧不慢的节奏。你不是没有野心，你只是更懂得细水长流，稳稳的幸福才最靠谱。比起一夜暴富，你更愿意每年赚个10%，安安稳稳地变有钱。',
  aggressive: '你表面上是敢闯敢拼的财富猎手，实际上是眼光长远的时间合伙人。别人盯着每天的涨跌心跳加速，你看到的是十年后的复利曲线。愿意为了长期收益承受暂时的浮亏，哪怕账户绿一片也能淡定喝茶。\n\n你从不追热点，也不炒短线，只买自己看得懂的优质公司和指数基金。别人在频繁调仓的时候，你在默默加仓；别人在恐慌抛售的时候，你在捡便宜筹码。你不是不怕亏钱，你只是相信，时间会奖励有耐心的人。你知道，真正的财富不是靠运气赚来的，而是靠时间熬出来的。',
  speculative: '你表面上是追求新鲜的冒险家，实际上是在市场风口冲浪的弄潮儿。别人谈长期价值你觉得太慢，你更愿意抓住当下的每一个热点机会。对新事物充满好奇，行动力超强，愿意为了可能的高收益承担相应风险。\n\n你的手机里关注了几十个财经博主，每天刷遍各大理财群，哪里有热点就往哪里冲。AI火了买AI，新能源火了买新能源，什么热门买什么。你不是不知道风险，你只是不想错过任何一个改变生活的可能。你明白高收益必然伴随高风险，所以每次出手都会给自己设好止损线，愿赌服输。',
  retirement: '你表面上是未雨绸缪的规划大师，实际上是一心想早日退休的躺平预备军。别人在月光消费享受当下，你在默默定投为退休攒钱。不在乎一时的涨跌，只关心几十年后能不能不用上班也能过得舒服。\n\n你给自己定了明确的退休目标，每个月工资到手第一件事就是把定投的钱转走。你从不乱花钱，也不羡慕别人的奢侈品，因为你知道，现在的每一分节省，都是未来自由的筹码。你不是活在未来，你只是不想老了还要为柴米油盐发愁。你最大的梦想，就是40岁之前攒够养老钱，然后去环游世界。',
  lifestyle: '你表面上是追求品质生活的享乐主义者，实际上是把"快乐第一"刻进骨子里的快乐投资人。别人投资是为了数字不断上涨，你投资是为了能买喜欢的东西、去想去的地方。不追求一夜暴富，只希望有稳定的被动收入支撑自己的小确幸。\n\n你投资的唯一标准就是：能不能让我过得更开心。你会买股息高的股票，用分红来买奶茶和电影票；你会买债券基金，用利息来支付旅行费用。你不是不努力赚钱，你只是更懂得赚钱的最终意义。在你看来，钱只是工具，能让自己和家人过得开心，才是最重要的事情。',
  learning: '你表面上是博学多才的投资达人，实际上是沉迷研究的财报挖掘机。别人靠感觉和推荐买基金，你靠K线图、财报和研报做决策。愿意花大量时间学习投资知识，甚至比很多理财经理都专业。\n\n你的书架上摆满了投资书籍，你的收藏夹里全是研报和行业分析。别人在刷短视频的时候，你在看上市公司年报；别人在讨论八卦的时候，你在分析行业趋势。你不是为了赚钱而赚钱，你只是享受把事情搞明白的成就感。对你来说，投资不仅是赚钱的方式，更是一种学习和成长的过程。',
  follow_trend: '你表面上是紧跟潮流的信息达人，实际上是擅长抄作业的理财新手。别人分享的好产品你会心动，大家都在讨论的机会你也想试试。容易被市场情绪影响，偶尔会追涨杀跌。\n\n你手机里关注了很多理财博主，每天都会看他们的推荐。别人说哪个基金好，你就跟着买；别人说哪个股票要涨，你就赶紧加仓。虽然偶尔会踩坑，但也赚到过一些小钱。你不是不想赚钱，你只是还在慢慢摸索适合自己的投资节奏。你相信，只要多学习、多总结，总有一天也能成为理财高手。',
  passive: '你表面上是佛系躺平的摆烂选手，实际上是嫌麻烦的极简主义者。别人每天盯盘调仓忙得不亦乐乎，你买完基金就再也不打开APP了。不在乎短期涨跌，也不想为了钱耗费太多精力。\n\n你的投资方式简单到极致：每个月发工资那天，自动定投几只指数基金，然后就不管了。一年可能才看一次账户，涨了就开心一下，跌了也无所谓。你不是不关心收益，你只是觉得生活中还有很多比赚钱更重要的事。与其每天为了涨跌焦虑，不如把时间花在自己喜欢的事情上，让钱自己慢慢生钱。',
  debt_pressure: '你表面上是光鲜亮丽的都市白领，实际上是正在努力上岸的奋斗者。别人在讨论怎么投资增值，你在认真规划每个月的还款计划。每个月工资到手先还债，剩下的才用来维持生活。\n\n你每天都在精打细算，能省则省，戒掉了奶茶和外卖，取消了所有不必要的会员。你不敢生病，不敢辞职，甚至不敢谈恋爱，因为你知道，一旦断了收入，整个生活就会崩塌。你不是不想理财，你只是在一步一步走出暂时的困境。你相信，只要坚持下去，总有一天能还清所有债务，轻装上阵，开始新的生活。',
};

export const PERSONALITY_TYPE_IMAGES: Record<PersonalityType, string> = {
  conservative: '/images/conservative.png',
  balanced: '/images/balanced.png',
  aggressive: '/images/aggressive.png',
  speculative: '/images/speculative.png',
  retirement: '/images/retirement.png',
  lifestyle: '/images/lifestyle.png',
  learning: '/images/learning.png',
  follow_trend: '/images/follow_trend.png',
  passive: '/images/passive.png',
  debt_pressure: '/images/debt_pressure.png',
};
