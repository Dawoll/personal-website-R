import polishFlag from '../assets/icons/pl_white_icon.svg'
import russianFlag from '../assets/icons/ru_white_icon.png'

export const players = [
  { id: 'snax', nickname: 'Snax', name: 'Janusz Pogorzelski', age: '33 lata', team: 'GamerLegion', winnings: '≈ 3 924 310 zł', flag: polishFlag, country: 'Polska', profile: 'https://www.hltv.org/player/2553/snax' },
  { id: 'magnojez', nickname: 'Magnojez', name: 'Kirill Rodnov', age: '22 lata', team: 'BetBoom', winnings: '≈ 688 662 zł', flag: russianFlag, country: 'Rosja', profile: 'https://www.hltv.org/player/21667/magnojez' },
  { id: 'zweih', nickname: 'Zweih', name: 'Ivan Gogin', age: '19 lat', team: 'Parivision', winnings: '≈ 1 411 895 zł', flag: russianFlag, country: 'Rosja', profile: 'https://www.hltv.org/player/23685/zweih' },
]

export const videos = Array.from({ length: 9 }, (_, index) => ({
  id: `video-${index + 1}`,
  title: `Nagranie ${index + 1}`,
  src: `${import.meta.env.BASE_URL}assets/videos/yt_video_${index + 1}.mp4`,
}))
