export default class EditorControler{
    constructor(app, levelEditor, cursor){
        this.app = app
        this.levelEditor = levelEditor
        this.cursor = cursor
        //the labels here are used to generate the keys help overlay
        this.keys = {
            aKey: {
                keyCode: 'KeyA',
                label: 'rotate tunnel'
            },
            dKey: {
                keyCode: 'KeyD',
                label: 'rotate tunnel'
            },
            eKey: {
                keyCode: 'KeyE',
                label: 'e key does a thing'
            },
            jKey: {
                keyCode: 'KeyJ',
                label: 'place tap note'
            },
            kKey: {
                keyCode: 'KeyK',
                label: 'place tap note'
            },
            lKey: {
                keyCode: 'KeyL',
                label: 'place tap note'
            },
            iKey: {
                keyCode: 'KeyI',
                label: 'place rail'
            },
            qKey: {
                keyCode: 'KeyQ',
                label: ''
            },
            wKey: {
                keyCode: 'KeyW',
                label: 'advance forward in the tunnel'
            },
            sKey: {
                keyCode: 'KeyS',
                label: 'retrocede through the tunnel'
            },
            hKey: {
                keyCode: 'KeyH',
                label: ''
            },
            tab: {
                keyCode: 'Tab',
                label: ''
            },
            spacebar: {
                keyCode: 'Space',
                label: ''
            },
            key1: {
                keyCode: 'Digit1',
                label: 'toggle camera'
            },
            key2: {
                keyCode: 'Digit2',
                label: 'toggle camera'
            }
        }
    }

    addKeyEvents = () => {
        window.addEventListener('keydown', this.controllerKeyEvents)
    }

    controllerKeyEvents = (e) => {
        //lane forward
        if(e.code === this.keys.wKey.keyCode){
            this.moveTunnel(e)
        }
        //lane back
        if(e.code === this.keys.sKey.keyCode){
            this.moveTunnel(e)
        }
        //lane switch
        if (e.code === this.keys.aKey.keyCode) {
            this.rotateTunnel(e)
        }
        //lane switch
        if (e.code ===  this.keys.dKey.keyCode) {
            this.rotateTunnel(e)
        }
        if(e.code === this.keys.tab.keyCode){
            console.log("TAB KEY PRESSED")
        }
        if(e.code === this.keys.spacebar.keyCode){
            // this.handleCrouch()
        }
        if(e.code === this.keys.jKey.keyCode){
            this.handlePlaceTapNote(0)
        }
        if(e.code === this.keys.kKey.keyCode){
            this.handlePlaceTapNote(1)
        }
        if(e.code === this.keys.lKey.keyCode){
            this.handlePlaceTapNote(2)
        }
        if(e.code === this.keys.qKey.keyCode){
            // THIS IS NOT THE REAL FUNCTION FOR THIS KEY...THIS IS JUST A TRIBUTE
            this.runTestCode()
        }
        if(e.code === this.keys.hKey.keyCode){
            return
        }
        if(e.code === this.keys.key1.keyCode){
            this.setNewCamera(0)
        }
        if(e.code === this.keys.key2.keyCode){
            this.setNewCamera(1)
        }
    }

    removeKeyEvents = () => {
        window.removeEventListener('keydown', this.controllerKeyEvents)
    }

    rotateTunnel = (e) => {
        console.log("editor rotating...")
        if (e.code === this.keys.aKey.keyCode) this.levelEditor.changeLane(1)
            //right lane switch
        if (e.code ===  this.keys.dKey.keyCode) this.levelEditor.changeLane(-1)
    }

    handlePlaceTapNote = (subLaneIndex) => {
        this.app.levelEditor.placeTapNote(subLaneIndex)
    }

    moveTunnel = (e) => {
        console.log("editor moving...")
        if (e.code === this.keys.wKey.keyCode) this.levelEditor.moveTunnel(1)
            //right lane switch
        if (e.code ===  this.keys.sKey.keyCode) this.levelEditor.moveTunnel(-1)
    }

    setNewCamera = (newIndex) => {
        this.app.levelEditor.setNewCamera(newIndex)
    }

    runTestCode = () => {
        const patternLength = this.app.levelEditor.totalBeatsInSong
        const mapJSON = this.app.levelEditor.mapHelper.exportMap(patternLength)
        console.log("exporting note map...", mapJSON)
    }

    run = (deltaTime) => {

    }
}