// DB 에 한국어로만 저장된 연맹 이름을 화면 언어에 맞춰 보여준다. 모르는 이름은 그대로.
const ORG_NAMES: Record<string, Record<string, string>> = {
  일본관광연맹: {
    ja: '日本観光連盟',
    en: 'Japan Tourism Federation',
    'zh-CN': '日本观光联盟',
    'zh-TW': '日本觀光聯盟',
    vi: 'Liên đoàn Du lịch Nhật Bản',
  },
}

export const orgName = (name: string | null | undefined, locale: string) => (name ? (ORG_NAMES[name]?.[locale] ?? name) : '')
