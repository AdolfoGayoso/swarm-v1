import './style.css'
import Phaser from 'phaser'

import BootScene from './scenes/bootScene';
import MainMenuScene from './scenes/mainMenuScene';
import DifficultyScene from './scenes/difficultyScene';
import SettingsScene from './scenes/settingsScene';
import RankingScene from './scenes/rankingScene';
import GameScene from './scenes/GameScene';
import MusicScene from './scenes/musicScene';
import PauseScene from './scenes/pauseScene';

const size = {
  width: 1800,
  height: 1012
}

const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement | null;

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.WEBGL,
  width: size.width,
  height: size.height,
  canvas: canvas ?? undefined,
  scene: [
    BootScene,
    MusicScene,
    MainMenuScene,
    DifficultyScene,
    SettingsScene,
    RankingScene,
    GameScene,
    PauseScene
  ]
};

new Phaser.Game(config);