import ui from './ui.js'
import act1 from './story/act1.js'
import act2 from './story/act2.js'
import act3 from './story/act3.js'
import act4 from './story/act4.js'
import journalist from './story/journalist.js'
import case2 from './story/case2.js'

export default { ...ui, story: { ...act1, ...act2, ...act3, ...act4, ...journalist, ...case2 } }
