import ENUMS from "./enums"
import { GAME_STATES } from "./gameStates"


export const FONT_SIZE = {
    XS: 14,   // fine print — combo counters, small labels, debug overlays
    SM: 20,   // secondary HUD text — sublabels, tooltips
    MD: 28,   // default UI text — HUD stats, menu items
    LG: 42,   // emphasis — hit judgement popups (LOCKED/CLEAN/DROPPED), section headers
    XL: 64,   // hero text — big score reveals, RESULTS screen title, LOSSLESS stamp
}

export const COLOR_PALETTE = {
        black: '#050510',
        cyan: '#00FFEE',
        orange: '#FF5500',
        purple: '#9900FF',
        gold: '#FFD700',
        green: '#00FF88',
        red: '#FF2244',
        highlight: '#F0F0FF',
}

export const levelConfig = {
    INITIAL_GAME_STATE: GAME_STATES.TITLE,
    TUNNEL_LENGTH: 100,
    TUNNEL_RADIUS: 1,
    LANE_COUNT: 8,
    SUB_LANE_COUNT: 3,
    STARTING_LANE: 0,
    STARTING_SUB_LANE: 1,
    SPEED: 7,
    PLAYER_DEFAULT_JUMP_HEIGHT: .5,
    PLAYER_MAX_JUMP_HEIGHT: 1.5,
    RING_COUNT: 12,
    RING_SPACING: 2,
    GATE_RING_BEAT_SUBDIVISION: 2,  //atm, how many gate rings appear per beat
    GATE_RING_BEAT_SUBDIVISION_EDITOR: 4, //the finest granularity of rings to generate
    RING_COLOR: 0x27BBF5, //ring color in menus
    PLAYER_Z_VALUE: .2,
    PLAYER_RING_COLOR: 0x27F542,
    PLAYER_ACCEL: 5,
    PLAYER_STARTING_HEALTH: 3000,
    PLAYER_STARTING_UPLINK: 1000,
    PLAYER_MAX_UPLINK: 1000,
    SURGE_LIMIT: 3,  //how much surge u need to overclock
    COUNTDOWN_BEATS: 4,  //how many beats the countdown is. used to offset notes
    WORLD_FRICTION: 0.98,
    WORLD_GRAVITY: -.007,
    EDITOR_DEFAULT_BPM: 140,
    EDITOR_DISPLAY_LABELS_DEFAULT_VALUE: true,
    EDITOR_BEAT_SUBDIVISION_OPTIONS: [1, 2, 3, 4],//quarter, eighth, triplet, sixteenth
    //enom for note node types
    NOTE_NODE_TYPE: {
        TAPNOTE: 'TAPNOTE',
        RAMP: 'RAMP',
        RAIL: 'RAIL'
    },
    JUDGEMENT_ENUMS: {
        PERFECT: 'PERFECT',
        GOOD: 'GOOD',
        MISS: 'MISS',
        RESYNCED: 'RESYNCED',
        SYNC_BROKEN: 'SYNC_BROKEN',
        HOLD: 'HOLD',
        BAIL: 'BAIL',
        RELEASE: 'RELEASE',
        NEURO: 'NEURO',
        //null is just for utility, preventing double taps,e tc
        NULL: 'NULL'
    },
    HIT_EFFECT_CATEGORY_ENUMS: {
        NOTE: 'NOTE',
        GRIND: 'GRIND',
        LAND: 'LAND',
        TRICK:'TRICK'
    },
    //for mapping judgements with their hit effect category
    JUDGEMENT_CATEGORY_MAP: {
        //NOTE
        [ENUMS.JUDGEMENT.PERFECT]: ENUMS.HIT_EFFECT_CATEGORY.NOTE,
        [ENUMS.JUDGEMENT.GOOD]: ENUMS.HIT_EFFECT_CATEGORY.NOTE,
        [ENUMS.JUDGEMENT.MISS]: ENUMS.HIT_EFFECT_CATEGORY.NOTE,
        //GRIND
        [ENUMS.JUDGEMENT.HOLD]: ENUMS.HIT_EFFECT_CATEGORY.GRIND,
        [ENUMS.JUDGEMENT.BAIL]: ENUMS.HIT_EFFECT_CATEGORY.GRIND,
        [ENUMS.JUDGEMENT.RELEASE]: ENUMS.HIT_EFFECT_CATEGORY.GRIND,
        //LAND
        [ENUMS.JUDGEMENT.RESYNCED]: ENUMS.HIT_EFFECT_CATEGORY.LAND,
        [ENUMS.JUDGEMENT.SYNC_BROKEN]: ENUMS.HIT_EFFECT_CATEGORY.LAND,
        //TRICK
        [ENUMS.JUDGEMENT.A]: ENUMS.HIT_EFFECT_CATEGORY.TRICK,
        [ENUMS.JUDGEMENT.S]: ENUMS.HIT_EFFECT_CATEGORY.TRICK,
        [ENUMS.JUDGEMENT.D]: ENUMS.HIT_EFFECT_CATEGORY.TRICK,
    },
    //how much a miss good or perfect affect player health
    HIT_RATING_VALUES:{
        PERFECT: {health: 3, uplink: 30},
        GOOD: {health: 2, uplink: 10},
        MISS: {health: -3, uplink: -70},
        BAIL: {health: -3, uplink: -30},
        HOLD: {health: -3, uplink: 2},
        RESYNCED: {uplink: 0},
        SYNC_BROKEN: {uplink: 0},
        RELEASE: {uplink: 20},
        NEURO: {uplink: 20},
        S: {uplink: 0},
        A: {uplink: 0},
        D: {uplink: 0},
        NULL: {uplink: 0}
    },
    //timing windows for all note node judgements - ramps, rails, tapNotes
    NOTE_TIMING: {
        GOOD: 0.3,
        PERFECT: 0.15,
        //resynced is landing from ramp
        //this grace period is how long before and after landing to check for w press
        RESYNCED_CHECK_GRACE_PERIOD: 0.25,
        RESYNCED: 0.15,
        //grind completion,
        [ENUMS.JUDGEMENT.NEURO]: 0.15
    },
    //how much each note judgement affects score
    JUDGEMENT_SCORE_DICT: {
        PERFECT: 100,
        GOOD: 50,
        MISS: 0,
        A: 50,
        S: 50,
        D: 50,
        //currently resynced (landing from a ramp) doesnt reward points jst continues combo
        //but i need this reference here for score manager updateScore to work w resyncs
        RESYNCED: 0,
        SYNC_BROKEN: 0,
        
        BAIL: 0,
        HOLD: 20,
        RELEASE: 0,
        NERUO: 100
    },
    
    UI_COLOR_PALETTE: {
        black: '#050510',
        cyan: '#00FFEE',
        orange: '#FF5500',
        purple: '#9900FF',
        gold: '#FFD700',
        green: '#00FF88',
        red: '#FF2244',
        highlight: '#F0F0FF',
    },
    UI_HIT_EFFECT_COLOR_DICT:{
        fill:{
            PERFECT: 0x1485fb,//<--cyan from UI_COLOR_PALETTE
            GOOD: 0x14fb16,  //<--green 
            MISS: 0xFF2244,  //<---red from 
            RESYNCED: 0xedffec,
            SYNC_BROKEN: 0xFF2244,
            HOLD: 0x000000,
            BAIL: 0Xffffff,
            RELEASE: 0xffffff,
            NERUO: 0xfbc52b,
            A: 0x000000,
            S: 0x000000,
            D: 0x000000,
        },
        outline:{
            PERFECT: 0xF0F0FF,//<--white from UI_COLOR_PALETTE
            GOOD: 0xFfFfFF,  //<--white from UI_COLOR_PALETTE
            MISS: 0xF0F0FF,  //<---white from UI_COLOR_PALETTE
            RESYNCED: 0xf7ff29,
            SYNC_BROKEN: 0xF0F0FF,
            HOLD: 0x000000,
            BAIL: 0X000000,
            RELEASE: 0x000000,
            NERUO: 0x992bfb,
            A: 0x000000,
            S: 0x000000,
            D: 0x000000,
        } 
    },
    UI_FONTS_DICT: {
        uiFont1: '/assets/fonts/OCRAEXT.TTF',
        uiFont2: '/assets/fonts/whitrabt.ttf',
        judgements: '/assets/fonts/judgements_font.otf'
    },
    //general ui settings:
    UI_SETTINGS: {
        width: 1600,
        height: 900,
    },
    NOTE_COLORS: {
        TAP_NOTE:{
            0: '#FFD700',
            1: '#00FF88',
            2: '#FF2244'
        },
        RAIL: COLOR_PALETTE.gold,
        RAMP: 0xffffff
        
    },
    GATE_RING_COLORS:{
        [ENUMS.BEAT_SUBDIVISON_STRINGS.DOWN]: COLOR_PALETTE.cyan,
        [ENUMS.BEAT_SUBDIVISON_STRINGS.UP]: COLOR_PALETTE.red,
        [ENUMS.BEAT_SUBDIVISON_STRINGS.SIXTEENTH]: COLOR_PALETTE.gold,
    },
    OVERCLOCK_VISUALS_SETTINGS:{
        WhooshEmitter: {
            //amount of emitters to spawn at the beginning of level to save resources
            amount: 14,
            //the speed the emitter travels down the lane
            emitterSpeed: 14,
            particleColor: 0x00ffff,
            particleSize: 0.2 ,
            particleSpeed: 3,
            numberOfParticles: 300,
            
            lifetime: 2,
            lifetimeVariation: 1,
            velocity: {
                x: .0025, 
                y: .0025,
                z: 0
            },
            velocityVariation: 1,
            
            trailParticles: {
                speed : 14,
                size: 0.3,
                velocity: {
                    x: 0.01,
                    y: 0.21,
                    z: 0.0
                },
                lifetime: .5,
                numberOfParticles: 4,
                color: 0xffffff
            }
        }
    },
    ONE_SHOT_ANIMATIONS: [
        ENUMS.ANIMATIONS.CROUCH, 
        ENUMS.ANIMATIONS.GRABS.A, 
        ENUMS.ANIMATIONS.GRABS.S, 
        ENUMS.ANIMATIONS.GRABS.D,
        ENUMS.ANIMATIONS.PUMPL,
        ENUMS.ANIMATIONS.PUMPR,
        ENUMS.ANIMATIONS.IDLEL,
        ENUMS.ANIMATIONS.IDLER,
        ENUMS.ANIMATIONS.JUMP,
        ENUMS.ANIMATIONS.GRIND_CROUCH,
        ENUMS.ANIMATIONS.GRIND_JUMP,
        ENUMS.ANIMATIONS.GRIND_ENTER,
        ENUMS.ANIMATIONS.POWERSLIDE,
        ENUMS.ANIMATIONS.MANUAL_ENTER
    ],





    //UI COORD SYSTEM IS:
    //               height/2
    //                  |
    //                  |
    // -width/2<--------+------->width/2
    //                  |
    //                  |
    //              -height/2
    //positions, sizes, etc for individual ui "components" (meters, indicators, ui text)
    UI_COMPONENT_SETTINGS:{
        //all positions here are positions of the component's main container
        //local positioning within a main container handled in each class
        surgeMeter: {
            position: {x: -600, y: 350, z: 0},
            //meter nodes
            nodeSize: 30,
            fillColor: 0x00ffff, 
            outlineColor: 0x00ffff,
            //meter connecting line stuff
            connectingLineColorInactive: 0xffffff,
            connectingLineColorActive: 0xc979f0,
            baseWaveAmplitude: 1,
            maxWaveAmplitude: 5,
            beatIntensity: 2,
            connectingLineWidth: .02,
        },
        uplinkMeter:{
            position:{x: 610, y: 40, z: 0},
            backgroundPadding: 10,
            meterWidth: 380,
            meterHeight: 20,
            meterColors: {
                healthy: 0x00FFEE, // cyan from color dict
                warning: 0x00FF88, // green from color dict
                critical: 0xFF2244, // red from color dict
                peakHat: 0xffffff
            },
        },
        activeGrindDisplay:{
            position:{x: 0, y: -150, z: 0},
            fontColor: 0x000000,
            fontSize: FONT_SIZE.LG
        },
        noteHitEffects: {
            position: {x: -400, y: 0, z: 0}
        },
        grindHitEffects: {
            position: {x: 400, y: 0, z: 0}
        },
        landHitEffects: {
            position: {x: 300, y: -200, z: 0}
        },
        trickHitEffects: {
            position: {x: -200, y: 400, z: 0}
        },
        scoreContainer: {
            fontSize: 50,
            position: {x: 300, y: 200, z: 0}
        },
        comboContainer: {
            fontSize: 50,
            position: {x: -200, y: -100, z: 0}
        },
        healthContainer: {
            fontSize: 50,
            position: {x: 300, y: 350, z: 0}
        }
    },
    EDITOR_UI_COMPONENT_SETTINGS:{
        loadSongButtonContainer:{
            position: {x: 300, y: 350, z: 0},
            fontSize: {label: 25},
            fontColor: 0xffffff,
            size: {width: 200, height: 100}
        },
        bpmInputContainer:{
            position: {x: 70, y: 350, z: 0},
            fontSize: {label: 25, text: 50},
            fontColor: 0xffffff,
            size: {width: 200, height: 100}
        },
        genericButton:{
            fontSize: 25,
            fontColor: 0xffffff,
            size:{width: 150, height: 80},
            padding: 3
        },
        genericCheckbox:{
            fontSize: 25,
            fontColor: 0xffffff,
            boxSize: 30,
            gap: 50, //space between box and label
            xArmThickness: 4,
            xColor: COLOR_PALETTE.cyan,
            borderColor: COLOR_PALETTE.cyan,
            boxBackgroundColor: COLOR_PALETTE.black
        },
        setupOkButton: {
            position: {x: 300, y: 100, z:0},
            bgColor: COLOR_PALETTE.black,
            fontColor: COLOR_PALETTE.cyan,
            borderColor: COLOR_PALETTE.cyan 
        },
        beatGridSelectorContainer: {
            position: {x: -675, y: 420, z: 0},
            fontSize: {label: 25, text: 50},
            fontColor: 0xffffff,
            size: {width: 200, height: 100}
        },
        gateRingLabels: {
            position: {x: -640, y: 420, z: 0},
            rotation: {
                x: 90 * (Math.PI/180), 
                y: 45 * (Math.PI/180), 
                z: Math.PI/2
            },
            //alternate rotation to face the second camera
            aerialRotation: {
                x: 180 * (Math.PI/180), 
                y: 270 * (Math.PI/180), 
                z: 270 * (Math.PI/180)
            },
            backgroundColor: 0xffffff,
            fontSize: .175,
            fontColor: COLOR_PALETTE.black,
            borderColor: COLOR_PALETTE.purple,
            size: {width: 200, height: 100},
        },
        showBeatLabelsCheckbox:{
            position: {x: -675, y: 300, z: 0}
        },
        keysOverlay: {
            overlaySize: {width: 800, height: 500},
            fontSize: 20,
            fontColor: COLOR_PALETTE.cyan,
            borderColor: COLOR_PALETTE.cyan,
            backgroundColor: COLOR_PALETTE.black,
            opacity: 0.5,
            verticalPadding: 10,
            horizontalPadding: 10
        }
    },
    RENDER_ORDER: {
        WORLD_OPAQUE: 0,      // tunnel, notes, ramps, rings
        FLOOR_GLASS: 1,       // transparent glass panels
        FLOOR_OVERCLOCK: 2,   // opaque circuit board panels
        WORLD_FX: 3,          // hit effects in world space
        UI: 4                 // HUD, score, combo text
    },
    GRAPHICS: {
        BLOOM: {
            STRENGTH: .5,
            RADIUS: 0.4,
            THRESHOLD: 0.3,
        },
        TONE_MAPPING_EXPOSURE: 1.0,
    }
}