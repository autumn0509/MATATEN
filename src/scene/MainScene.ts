import Phaser from 'phaser'

export class MainScene extends Phaser.Scene {
  private player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys

  constructor() {
    super({ key: 'MainScene' })
  }

  preload() {
    this.load.image('tiles', 'assets/tiles.png')
    // simple placeholder: we'll use a graphics-generated sprite
  }

  create() {
    // ground
    const ground = this.add.rectangle(400, 580, 800, 40, 0x654321)
    this.physics.add.existing(ground, true)

    // player (simple rectangle converted to texture)
    const gfx = this.add.graphics()
    gfx.fillStyle(0x00aa00)
    gfx.fillRect(0, 0, 32, 48)
    gfx.generateTexture('player', 32, 48)
    gfx.destroy()

    this.player = this.physics.add.sprite(100, 500, 'player') as any
    this.player.setCollideWorldBounds(true)
    this.player.body.setSize(32, 48)

    this.physics.add.collider(this.player, ground)

    this.cursors = this.input.keyboard.createCursorKeys()
    // WASD support
    this.input.keyboard.addKeys('W,A,S,D')
  }

  update() {
    const keys = this.input.keyboard.addKeys('W,A,S,D') as any
    const left = keys.A.isDown || this.cursors.left.isDown
    const right = keys.D.isDown || this.cursors.right.isDown
    const jump = keys.W.isDown || this.cursors.up.isDown

    const speed = 200

    if (left) {
      this.player.setVelocityX(-speed)
    } else if (right) {
      this.player.setVelocityX(speed)
    } else {
      this.player.setVelocityX(0)
    }

    if (jump && (this.player.body as Phaser.Physics.Arcade.Body).onFloor()) {
      this.player.setVelocityY(-450)
    }
  }
}
