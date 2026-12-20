import { audioAssetManifest } from './assetManifest'

import Player from './game/Player'
import Level from './game/Level'
import Application from './game/Application'
import Controller from './game/Controller'
import HitManager from './game/HitManager'
import UiManager from './game/ui/UiManager'
import AudioManager from "./game/AudioManager"

import { createGameStates } from './gameStates'
import StateMachine from './game/StateMachine'
import TitleScreen from './game/TitleScreen'
import ScoreManager from './game/ScoreManager'
import ResultsScreen from './game/ResultsScreen'
import GameOverScreen from './game/GameOverScreen'
import SongSelectScreen from './game/SongSelectScreen'
import CountdownScreen from './game/CountdownScreen'
import PauseScreen from './game/PauseScreen'
import SurgeManager from './game/SurgeManager'
import OverclockVisualsManager from './game/OverclockVisualsManager'
import ModeSelectScreen from './game/ModeSelectScreen'
import LevelEditor from './game/editor/LevelEditor'
import LevelEditorSetupScreen from './game/editor/LevelEditorSetupScreen'
import EditorCursor from './game/editor/EditorCursor'
import EditorControler from './game/editor/EditorControler'


const mainApplication = new Application()
await mainApplication.initGaphicalAssets()

const audioManager = new AudioManager(mainApplication, audioAssetManifest)
await audioManager.loadAllSounds()

//set a particular song as the currently selected song
// audioManager.selectSong('testSong3')
// give application a reference to audioManager HERE
mainApplication.audioManager = audioManager

const ui = new UiManager(mainApplication)
ui.init()


//init the different "screens"
const titleScreen = new TitleScreen(mainApplication)
const resultsScreen = new ResultsScreen(mainApplication)
const gameOverScreen = new GameOverScreen(mainApplication)
const songSelectScreen = new SongSelectScreen(mainApplication, audioManager.loadedSounds.songs)
const modeSelectScreen = new ModeSelectScreen(mainApplication)
const countdownScreen = new CountdownScreen(mainApplication)
const pauseScreen = new PauseScreen(mainApplication)

const hitManager = new HitManager(mainApplication)
const overclockVisualsManager = new OverclockVisualsManager(mainApplication)
const level = new Level(mainApplication, hitManager, overclockVisualsManager)

//get the parts of the editor ready
const levelEditor = new LevelEditor(mainApplication)
const levelEditorCursor = new EditorCursor(mainApplication, levelEditor)
const levelEditorController = new EditorControler(mainApplication, levelEditor, levelEditorCursor)
// levelEditorController.init()
//this is a hacky place to call this maybe, but has to be called at least here, no earlier
ui.editorWriteHUD.giveKeysToKeysOverlay(levelEditorController.keys)
levelEditor.setCursor(levelEditorCursor)
const levelEditorSetupScreen = new LevelEditorSetupScreen(mainApplication)
levelEditorSetupScreen.init()

const scoreManager = new ScoreManager(mainApplication)
const surgeManager = new SurgeManager(mainApplication, scoreManager, level, hitManager)

//then init the hit manager
hitManager.init(ui.gameplayHUD.hitEffectsContainer, level.worldHitFxContainer)

//ooook now the player
const player = new Player(mainApplication, level)
player.init()
//gib player
level.setPlayer(player)

//key events for menu navigation are in the respective state containers/wrappers :o
//but all core gameplay control happens in a dedicated controller class :3
const controller = new Controller(mainApplication, level, player, hitManager)
controller.init()

//this setup function just gives the main app all the rest of the modules it needs
mainApplication.setup(level, player, controller, hitManager, ui, titleScreen, scoreManager, surgeManager, resultsScreen, gameOverScreen, songSelectScreen, modeSelectScreen, countdownScreen, pauseScreen, levelEditor, levelEditorSetupScreen, levelEditorController)

//this needed here to give some generic ui components their functionality
mainApplication.ui.editorWriteHUD.giveFunctions()

//createGameStates returns a state object with all the state's inited (sounds confusing
//but just go look at that function in './gameSates.js)
const gameStatesDictionary = createGameStates(mainApplication)

mainApplication.stateMachine = new StateMachine(mainApplication, gameStatesDictionary)

mainApplication.start()