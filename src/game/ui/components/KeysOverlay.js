import { levelConfig } from "../../../config";
import { createTextNode } from "../../../utils";
import * as THREE from 'three'

export default class KeysOverlay{
    constructor(app, parentContainer, clickableMeshes, childComponents){
        this.app = app
        this.parentContainer = parentContainer
        this.clickableMeshes = clickableMeshes
        this.childComponents = childComponents
        console.log("ASDFASDFA DEBUG", this.app)
        
        //SOME CONSTANTS FROM CONFIG
        this.OVERLAY_WIDTH = levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.overlaySize.width
        this.OVERLAY_HEIGHT = levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.overlaySize.height
        this.VERTICAL_PADDING = levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.verticalPadding
        this.HORIZONTAL_PADDING = levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.horizontalPadding
        this.FONT_SIZE = levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.fontSize
        this.SCREEN_WIDTH = levelConfig.UI_SETTINGS.width
        this.SCREEN_HEIGHT = levelConfig.UI_SETTINGS.height

        //this is just the text in the HUD letting players know how to open
        //the overlay
        this.showHelpOverlayText = createTextNode({
            text: 'H to toggle keys help overlay', fontSize: 20,
            color: 0xffffff, x:520, y: -400, z:0 
        })
        this.showHelpOverlayText.fillOpacity = 0.5
        this.showHelpOverlayText.sync()
        this.parentContainer.add(this.showHelpOverlayText)

        //ok this is the main container for the overlay ie where all the labels are
        this.mainContainer = new THREE.Group()
        this.mainContainer.name = "keys overlay main container"
        this.mainContainer.position.set(0,0,0)

        this.overlayBackgroundGeometry = new THREE.PlaneGeometry(this.OVERLAY_WIDTH, this.OVERLAY_HEIGHT)
        this.overlayBackgroundMaterial = new THREE.MeshBasicMaterial({
            color: levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.backgroundColor,
            transparent: true,
            opacity: levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.opacity,
            depthWrite: false,
            })
        this.overlayBackgroundMesh = new THREE.Mesh(this.overlayBackgroundGeometry, this.overlayBackgroundMaterial)
        this.overlayBackgroundMesh.layers.set(1)      
        this.overlayBackgroundMesh.renderOrder = 0   
        this.overlayBackgroundMesh.name = 'overlay background mesh'
        
        this.mainContainer.add(this.overlayBackgroundMesh)
        //default to invisible 
        this.mainContainer.visible = false
        this.parentContainer.add(this.mainContainer)
    }

    giveKeysAndInit = (keys) => {
        this.keysObject = keys
        console.log("-----KEYS GIVEN!!!-----", keys)
        this.init()
    }

    init = () => {
        const keysValues = Object.values(this.keysObject)
        console.log("HEY CHECK THIS AND MAKE SURE: ", keysValues)
        //loop over the keysValues and make a label for each 
        //eeach value is an object like {keyCode: 'KeyA', label: 'a description of the key'}
        keysValues.forEach((obj, index) => {
            const overlayEntry = this.createSingleOverlayEntry(obj, index)
            this.mainContainer.add(overlayEntry)
        })
    }

    createSingleOverlayEntry = (keyObject, index) => {
        // const keyGroup = new THREE.Group()
        // keyGroup.name = `${keyObject.keyCode} group`

        const parsedLabel = this._parseKeyCode(keyObject.keyCode)
        const description = keyObject.label
        const position = this._getPosition(index)

        const labelTextNode = createTextNode({
            text: `${parsedLabel} - ${description}`,
            fontSize: this.FONT_SIZE,
            color: levelConfig.EDITOR_UI_COMPONENT_SETTINGS.keysOverlay.fontColor,
            x: position.x, y: position.y, z: position.z
        })

        return labelTextNode
    }

    _parseKeyCode = (keyCode) => {
        if(keyCode.includes("Digit")){
            return keyCode.replace("Digit", "")
        } 
        else if (keyCode.includes("Key")){
            return keyCode.replace("Key", "")
        }  
        else return keyCode
    }

    _getPosition = (index) => {
        const TOTAL_ENTIRES = Object.values(this.keysObject).length
        const HEIGHT_OF_SINGLE_ENTRY = this.FONT_SIZE + this.VERTICAL_PADDING
        const ENTIRES_PER_COLUMN = Math.floor(this.OVERLAY_HEIGHT / HEIGHT_OF_SINGLE_ENTRY)
        const NUMBER_OF_COLUMNS = Math.ceil(TOTAL_ENTIRES / ENTIRES_PER_COLUMN)
        const COLUMN_WIDTH = this.OVERLAY_WIDTH/NUMBER_OF_COLUMNS

        const leftSideOfOverlay = -this.OVERLAY_WIDTH / 2  
        const topSideOfOverlay = this.OVERLAY_HEIGHT / 2 

        const columnNumber = Math.floor(index / ENTIRES_PER_COLUMN)
        const xColumnOffset = columnNumber * COLUMN_WIDTH
        const newPosition = {
            x: leftSideOfOverlay + xColumnOffset + this.HORIZONTAL_PADDING, 
            y: (topSideOfOverlay - this.VERTICAL_PADDING) - (index % (ENTIRES_PER_COLUMN)) * (HEIGHT_OF_SINGLE_ENTRY), 
            z: 0.02
        }

        return newPosition
    }

    toggleOverlayVisibility = () => {
        console.log("it's visible")
        console.log("it's invisible")
        this.mainContainer.visible = !this.mainContainer.visible
    }

    //TO DO: MAKE THIS RESET FUNC!
    reset = () => {

    }
}