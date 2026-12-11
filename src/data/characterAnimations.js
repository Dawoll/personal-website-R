import idle from '../assets/game_gifs/game_character_idle.gif'
import up from '../assets/game_gifs/game_character_run_up.gif'
import left from '../assets/game_gifs/game_character_run_left.gif'
import right from '../assets/game_gifs/game_character_run_right.gif'
import down from '../assets/game_gifs/game_character_run_down.gif'
import attack from '../assets/game_gifs/game_character_attack_knife.gif'

export default [
  { id: 'idle', label: 'Bezczynność', src: idle },
  { id: 'up', label: 'Bieg w górę', src: up },
  { id: 'left', label: 'Bieg w lewo', src: left },
  { id: 'right', label: 'Bieg w prawo', src: right },
  { id: 'down', label: 'Bieg w dół', src: down },
  { id: 'attack', label: 'Atak nożem', src: attack },
]
