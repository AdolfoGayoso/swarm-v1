import Phaser from "phaser";

import MusicScene from './musicScene';

export default class PauseScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PauseScene' });
    }

    preload() {

        this.load.image('pause-bg', 'assets/pause-bg.png');

        this.load.image('exit-pause-btn', 'assets/buttons/exit-pause-btn.png');
        this.load.image('exit-pause-btn-hover', 'assets/buttons/exit-pause-btn-hover.png');
        this.load.image('resume-pause-btn', 'assets/buttons/resume-pause-btn.png');
        this.load.image('resume-pause-btn-hover', 'assets/buttons/resume-pause-btn-hover.png');

        this.load.audio('click-sound', 'assets/audio/sfx/main-menu-btn-click.mp3');
        this.load.audio('hover-sound', 'assets/audio/sfx/main-menu-btn-hover.mp3');

    }

    create() {

        const { width, height } = this.scale;

        const musicScene = this.scene.get('MusicScene') as MusicScene;
        if (musicScene) {
            musicScene.pauseAllMusic();
        }

        this.input.setDefaultCursor('default');

        this.add.image(width / 2, height / 2, 'pause-bg').setOrigin(0.5);

        const resumeBtn = this.add.image(width / 2 + 200, height * 0.55, 'resume-pause-btn').setInteractive();
        const exitBtn = this.add.image(width / 2 - 200, height * 0.55, 'exit-pause-btn').setInteractive();

        resumeBtn.on('pointerup', () => {
            this.sound.play('click-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
            this.input.setDefaultCursor('none');
            if (musicScene) {
                musicScene.resumeMusic();
            }
            this.scene.resume('GameScene');
            this.scene.stop();
        });

        resumeBtn.on('pointerover', () => {
            this.sound.play('hover-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
            resumeBtn.setTexture('resume-pause-btn-hover');
        });

        resumeBtn.on('pointerout', () => {
            resumeBtn.setTexture('resume-pause-btn');
        });

        exitBtn.on('pointerup', () => {
            this.sound.play('click-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
            if (musicScene) {
                musicScene.stopAllMusic();
                musicScene.playMenuMusic();
            }
            this.scene.start('MainMenuScene');
            this.scene.stop('GameScene');
        });

        exitBtn.on('pointerover', () => {
            this.sound.play('hover-sound', { volume: this.registry.get('sfxVolume') ?? 0.5 });
            exitBtn.setTexture('exit-pause-btn-hover');
        });

        exitBtn.on('pointerout', () => {
            exitBtn.setTexture('exit-pause-btn');
        });

    }

    update() {

    }

}
