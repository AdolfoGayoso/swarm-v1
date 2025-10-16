import Phaser from "phaser";

import MusicScene from './musicScene';

export default class GameScene extends Phaser.Scene {

  private crosshair!: Phaser.GameObjects.Image;

  private ammoPanel!: Phaser.GameObjects.Sprite;

  private difficulty!: string;

  private ammoCount: number = 5;

  constructor() {
    super({ key: 'GameScene' });

  }

  init(data: { difficulty: string }) {
    this.difficulty = data.difficulty;
    console.log(`Juego iniciado en dificultad: ${this.difficulty}`);
  }

  preload() {

    this.load.image('game-bg', 'assets/game-bg.png');

    this.load.image('pause-btn', 'assets/buttons/pause-btn.png');
    this.load.image('pause-btn-hover', 'assets/buttons/pause-btn-hover.png');

    this.load.image('ammo-panel-5', 'assets/gameplay/ammo-panel-5.png');
    this.load.image('ammo-panel-4', 'assets/gameplay/ammo-panel-4.png');
    this.load.image('ammo-panel-3', 'assets/gameplay/ammo-panel-3.png');
    this.load.image('ammo-panel-2', 'assets/gameplay/ammo-panel-2.png');
    this.load.image('ammo-panel-1', 'assets/gameplay/ammo-panel-1.png');
    this.load.image('ammo-panel-0', 'assets/gameplay/ammo-panel-0.png');

    this.load.spritesheet('ammo-panel', 'assets/gameplay/ammo-panel.png', {
      frameWidth: 340,
      frameHeight: 176
    });

    this.load.image('crosshair', 'assets/gameplay/crosshair.png');

  }

  create() {

    const { width, height } = this.scale;

    const musicScene = this.scene.get('MusicScene') as MusicScene;
    if (musicScene) {
      musicScene.stopAllMusic();
      musicScene.playGameplayMusic();
    }

    this.add.image(width / 2, height / 2, 'game-bg').setOrigin(0.5).setDisplaySize(width, height);


    this.crosshair = this.add.image(width / 2, height / 2, 'crosshair');
    this.crosshair.setDepth(100);
    this.input.setDefaultCursor('none');

    this.input.mouse?.disableContextMenu();

    this.ammoPanel = this.add.sprite(
      width - 200, // Posición a la derecha
      height - 100, // Posición abajo
      'ammo-panel'
    );





    const pauseButton = this.add.image(width * 0.05, height * 0.08, 'pause-btn').setInteractive();

    pauseButton.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pointer.event.stopPropagation();
      this.scene.pause();
      this.sound.play('click-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
      this.scene.launch('PauseScene');
    });

    pauseButton.on('pointerover', () => {
      this.sound.play('hover-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
      pauseButton.setTexture('pause-btn-hover');
    });

    pauseButton.on('pointerout', () => {
      pauseButton.setTexture('pause-btn');
    });


    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {

      const isOverPauseButton = (
        (pointer.x < 220) && (pointer.y < 200)
      );

      if (isOverPauseButton) {
        return;
      }

      if (pointer.leftButtonDown()) {

        if (this.ammoCount > 0) {
          this.ammoCount--;
          this.updateAmmoPanel()
          console.log(`Shot - Ammo: ${this.ammoCount}`);
        } else {
          console.log('No ammo')
        }
      }

      if (pointer.rightButtonDown()) {

        console.log('Reloading');
        this.ammoCount = 5
        this.updateAmmoPanel()

      }
    });

  }

  update() {
    this.crosshair.x = this.input.x;
    this.crosshair.y = this.input.y;
  }

  private updateAmmoPanel() {
    const frameIndex = 5 - this.ammoCount;
    this.ammoPanel.setFrame(frameIndex);
  }
}
