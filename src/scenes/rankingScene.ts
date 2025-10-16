import Phaser from "phaser";

export default class RankingScene extends Phaser.Scene {
  constructor() {
    super({ key: "RankingScene" });
  }

  preload() {
    this.load.image('menu-ranking-bg', 'assets/menu-ranking-bg.png');

    this.load.image('back-btn', 'assets/buttons/back-btn.png');
    this.load.image('back-btn-hover', 'assets/buttons/back-btn-hover.png');
  }

  create() {
    const { width, height } = this.scale;
    this.add.image(width / 2, height / 2, 'menu-ranking-bg').setOrigin(0.5).setDisplaySize(width, height);

    
    const MARGIN = 20;
    const backButton = this.add.image(MARGIN, MARGIN, 'back-btn')
      .setOrigin(0, 0)
      .setInteractive();

    backButton.on('pointerup', () => {
      this.sound.play('click-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
      this.scene.start('MainMenuScene'); 
    });

    backButton.on('pointerover', () => {
      this.sound.play('hover-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
      backButton.setTexture('back-btn-hover');
    });

    backButton.on('pointerout', () => {
      backButton.setTexture('back-btn');
    });
  
  
  }

  update() {
  
  }

}
