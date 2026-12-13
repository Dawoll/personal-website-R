import polishFlag from '../assets/icons/pl_white_icon.svg'
import russianFlag from '../assets/icons/ru_white_icon.png'

export const players = [
  { id: 'snax', nickname: 'Snax', name: 'Janusz Pogorzelski', age: '33 lata', team: 'GamerLegion', winningsPln: 3924310, winningsUsd: 996296, flag: polishFlag, country: 'Polska', profile: 'https://www.hltv.org/player/2553/snax' },
  { id: 'magnojez', nickname: 'Magnojez', name: 'Kirill Rodnov', age: '22 lata', team: 'BetBoom', winningsPln: 688662, winningsUsd: 174836, flag: russianFlag, country: 'Rosja', profile: 'https://www.hltv.org/player/21667/magnojez' },
  { id: 'zweih', nickname: 'Zweih', name: 'Ivan Gogin', age: '19 lat', team: 'Parivision', winningsPln: 1411895, winningsUsd: 358449, flag: russianFlag, country: 'Rosja', profile: 'https://www.hltv.org/player/23685/zweih' },
]

const recordingTitles = [
  'Mirage Pistol - 3K', 'Mirage Retake - 4K', 'Inferno Hold - 4K',
  'Mirage Retake - 3K', 'Mirage Retake - 3K', 'Inferno Rotation - 4K',
  'Mirage Hold - 3K', 'Mirage Pistol - 4K', 'Inferno Hold - 4K',
]

export const videos = recordingTitles.map((title, index) => ({
  id: `video-${index + 1}`,
  title,
  src: `${import.meta.env.BASE_URL}assets/videos/yt_video_${index + 1}.mp4`,
}))
