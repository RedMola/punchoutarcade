/**
 * MEOWBIT OLYMPICS
 *
 * Thirteen events:
 *   1. 100m Sprint   - tap A and B alternately to run
 *   2. Hurdles       - tap A and B to run, press UP to jump
 *   3. Long Jump     - set the angle, run with A / B, press UP at the board
 *   4. Weightlifting - tap A and B fast to lift the bar and hold it
 *   5. Archery       - move the bow with UP / DOWN, hold A to charge, release to shoot
 *   6. Shooting      - move with A / B, press UP to fire
 *   7. Basketball    - press A to jump, press UP at the peak
 *   8. High Jump     - run with A / B, press UP at the bar
 *   9. Swimming      - tap UP to swim 50m, DOWN to turn
 *  10. Gymnastics    - keep the needle in the center with A / B
 *  11. Fencing       - block with A, strike and counter with B
 *  12. Boxing        - press the shown key to block or punch
 *  13. Diving        - press A to dive, hold A to spin, release at 1.0
 *
 * Controls: A, B, UP and DOWN. Works on Meowbit (MakeCode Arcade).
 */

namespace SpriteKind {
    export const Runner = SpriteKind.create()
    export const Rival = SpriteKind.create()
    export const Hurdle = SpriteKind.create()
    export const Arrow = SpriteKind.create()
}

const W = 160
const H = 120

const COL_WHITE = 1
const COL_RED = 2
const COL_PINK = 3
const COL_ORANGE = 4
const COL_YELLOW = 5
const COL_TEAL = 6
const COL_GREEN = 7
const COL_BLUE = 8
const COL_LIGHTBLUE = 9
const COL_PURPLE = 10
const COL_LILAC = 11
const COL_NAVY = 12
const COL_TAN = 13
const COL_BROWN = 14
const COL_BLACK = 15

const NUM_EVENTS = 13
const EVENT_NAMES = ["100M SPRINT", "HURDLES", "LONG JUMP", "WEIGHTLIFTING", "ARCHERY", "SHOOTING", "BASKETBALL", "HIGH JUMP", "SWIMMING", "GYMNASTICS", "FENCING", "BOXING", "DIVING"]
const EVENT_HINT1 = [
    "TAP A AND B ALTERNATELY",
    "TAP A / B TO RUN",
    "SET ANGLE, THEN RUN",
    "TAP TO LIFT AND HOLD",
    "HOLD A TO CHARGE, UP TO AIM",
    "A / B TO AIM",
    "A JUMPS, UP SHOOTS",
    "TAP A / B TO RUN FASTER",
    "TAP UP IN RHYTHM",
    "KEEP THE NEEDLE CENTER",
    "BLOCK, THEN COUNTER",
    "BLOCK OR PUNCH",
    "HOLD A 0.5S, THEN RELEASE"
]
const EVENT_HINT2 = [
    "RUN 100M FAST AS YOU CAN",
    "PRESS UP TO JUMP",
    "PRESS UP AT THE BOARD",
    "KEEP THE BAR HIGH 3.0S",
    "MATCH YELLOW TO PURPLE",
    "PRESS UP TO SHOOT",
    "PRESS UP AT THE PEAK",
    "PRESS UP AT THE BAR",
    "PRESS DOWN TO TURN AT 25M",
    "A RIGHT, B LEFT",
    "A BLOCKS, B STRIKES",
    "PRESS THE SHOWN KEY",
    "SPIN 1.0 AT WATER ENTRY"
]
const EVENT_TARGETS = [
    "6.0S OR LESS",
    "12.0S OR LESS",
    "9.0M OR MORE",
    "HOLD 3.0S NEAR TOP",
    "5 BULLSEYES",
    "5 SHOTS IN THE CENTER",
    "5 SHOTS AT THE PEAK",
    "CLEAR ALL 3 BARS",
    "8.5S OR LESS",
    "STAY 100% STEADY",
    "5 BLOCKS + COUNTERS",
    "10 OF 10 ACTIONS",
    "5 DIVES AT SPIN 1.0"
]
const EVENT_SHORT = ["100M", "HURDLES", "LONGJMP", "WEIGHT", "ARCHERY", "SHOOT", "BASKET", "HIGHJMP", "SWIM", "GYM", "FENCE", "BOX", "DIVE"]

class Label {
    text: string = ""
    x: number
    y: number
    color: number
    font: image.Font

    constructor(x: number, y: number, color: number, font: image.Font) {
        this.x = x
        this.y = y
        this.color = color
        this.font = font
    }
}

let labels: Label[] = []
let promptLabel: Label = null
let promptText = "PRESS A"
let promptAt = 0
let inputLockUntil = 0
let cdLabel: Label = null
let cdUntil = 0
let cdFast = false
let practiceMode = false
let unscored = false
let practicePick = 0
let practiceNameLabel: Label = null
let practiceGoalLabel: Label = null
const SAVE_KEY = "oly_progress"
const BEST_KEY = "oly_bests"
let bestScores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
let bestTotal = 0

// pause and quit
let paused = false
let pauseAt = 0
let pauseTotal = 0
let pauseHold = 0

// quick play (5 random events) and menu
const QUICK_EVENTS = 5
let quickPlay = false
let playOrder: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
let playPos = 0
let quickBestTotal = 0
const BEST_Q_KEY = "oly_bests_q"
const SOUND_KEY = "oly_sound"
let soundOn = true
let menuPick = 0
let recordsHold = 0

let started = false
let lastMs = 0
let prevA = false
let prevB = false
let prevUp = false
let prevDown = false
let phase = "title"
let eventNo = 0
let scores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

// sprites
let player: Sprite = null
let rival: Sprite = null
let arrowSprite: Sprite = null
let hurdles: Sprite[] = []

// sprint
let raceStart = 0
let sprintDist = 0
let sprintSpeed = 0
let sprintTime = 0
let finishTime = 0
let lastTap = ""
let runFrame = 0
let runTimer = 0
let sprintDone = false
let sprintTimeLabel: Label = null
let sprintDistLabel: Label = null
let sprintMsgLabel: Label = null

// hurdles
let hurdleSpeed = 55
let hurdlesSpawned = 0
let hurdlesCleared = 0
let spawnGap = 140
let hurdleTap = ""
let stumble = 0
let jumpVy = 0
let onGround = true
let groundScroll = 0
let hurdlesDone = false
let hurdlesDoneAt = 0
let hurdleCountLabel: Label = null
let hurdleTimeLabel: Label = null
let hurdleStart = 0
let hurdleTime = 0
let stumbleLabel: Label = null

// long jump
// Long jump: the white board ends at LJ_FOUL_X, and the distance is
// measured from that line. 3.6 pixels are 1 metre.
const LJ_BOARD_X = 112
const LJ_FOUL_X = 118
const LJ_PX_PER_M = 3.6
const LJ_MAX_SPEED = 20
const LJ_END_X = 150
// Takeoff angle in degrees. 45 is the default and gives the longest jump.
const LJ_ANGLE_MIN = 30
const LJ_ANGLE_MAX = 60
const LJ_ANGLE_START = 30
const LJ_ANGLE_SWEEP = 40
// 45 degrees keeps the old flight: vx = speed * 2.5, vy = -235.
const LJ_V45 = 235
const LJ_SQRT2 = 1.41421356

let ljSpeed = 0
let ljAir = false
let ljVy = 0
let ljDone = false
let ljDoneAt = 0
let ljDist = 0
let ljFoul = false
let ljSpeedLabel: Label = null
let ljMsgLabel: Label = null
let ljAngleLabel: Label = null
let ljTap = ""
let ljVx = 0
let ljAngle = 45
let ljSetting = false
let ljSetDir = 1
let ljSetAt = 0
let ljWind = 0
let ljBonus = 0
let ljBest = 0
let ljBestAngle = 45
let ljLastAngle = 45
let ljWindLabel: Label = null
let ljBestLabel: Label = null
const LJ_BEST_KEY = "lj_best"

// weightlifting
let wlCharge = 0
let wlBest = 0
let wlHold = 0
let wlEndAt = 0
let wlDone = false
let wlDoneAt = 0
let wlLiftLabel: Label = null
let wlTimeLabel: Label = null
let wlMsgLabel: Label = null

// shooting
let shX = 80
let shTargetX = 80
let shTargetAt = 0
let shShot = 0
let shPoints = 0
let shWaitUntil = 0
let shDone = false
let shDoneAt = 0
let shShotLabel: Label = null
let shPointLabel: Label = null
let shHitLabel: Label = null
let shHits: number[] = []

// basketball
let bbShot = 0
let bbPoints = 0
let bbShotPts = 0
let bbFlying = false
let bbFlyAt = 0
let bbBallX = 60
let bbBallY = 80
let bbJumping = false
let bbPlayerY = 92
let bbVy = 0
let bbPeakTime = 0
let bbShotMade = false
let bbJumpStart = 0
let bbWaitUntil = 0
let bbDone = false
let bbDoneAt = 0
let bbShotLabel: Label = null
let bbPointLabel: Label = null
let bbHitLabel: Label = null
let bbCueLabel: Label = null
let bbHits: number[] = []

// high jump
let hjSpeed = 0
let hjAir = false
let hjVy = 0
let hjAttempt = 0
let hjClears = 0
let hjBarY = 60
let hjPassed = false
let hjJudged = false
let hjPeakY = 92
let hjOver = false
let hjOverAt = 0
let hjDone = false
let hjDoneAt = 0
let hjHitTop = false
let hjMsgLabel: Label = null
let hjTryLabel: Label = null
let hjClearLabel: Label = null

// swimming
let swStart = 0
let swSpeed = 0
let swDist = 0
let swTime = 0
let swStamina = 1
let swTurning = false
let swTurnAt = 0
let swTurnDone = false
let swFatigue = 0
let swRivalDist = 0
let swDone = false
let swDoneAt = 0
let swTimeLabel: Label = null
let swDistLabel: Label = null
let swMsgLabel: Label = null
let swStroke = 0
let swLastTap = 0
let swSplashT = 0
let swTurnProgress = 0
let swTurnResolved = false

// gymnastics
let balStart = 0
let balVal = 0
let balIn = 0
let balTime = 0
let balDone = false
let balDoneAt = 0
let balMsgLabel: Label = null

// fencing
let feStart = 0
let feRound = 0
let fePoints = 0
let feDone = false
let feDoneAt = 0
let feNextAt = 0
let feRoundActive = false
let feMode = 0
let feBlocked = false
let feResolved = false
let feCounterUntil = 0
let feEndAt = 0
let feStateStart = 0
let feRoundLabel: Label = null
let fePointLabel: Label = null
let feActionLabel: Label = null
let feHintLabel: Label = null
let feMsgLabel: Label = null
let feHits: number[] = []
let feRoundPoints = 0

// boxing
let bxStart = 0
let bxPunches = 0
let bxPoints = 0
let bxDone = false
let bxDoneAt = 0
let bxNextAt = 0
let bxResolved = false
let bxMode = 0
let bxButton = 0
let bxActionStart = 0
let bxActionLabel: Label = null
let bxHintLabel: Label = null
let bxMsgLabel: Label = null
let bxPointLabel: Label = null
let bxRoundLabel: Label = null
let bxClean = 0

// diving
let dvStart = 0
let dvDive = 0
let dvPoints = 0
let dvDone = false
let dvDoneAt = 0
let dvPhase = 0
let dvDiveStart = 0
let dvTuck = false
let dvSpin = 0
let dvPlayerY = 0
let dvVy = 0
let dvMsgLabel: Label = null
let dvPointLabel: Label = null
let dvTipLabel: Label = null
let dvDiveLabel: Label = null
let dvHits: number[] = []
let balTimeLabel: Label = null
let balZoneLabel: Label = null

// archery
let archeryStart = 0
let targetY = 60
let archeryPower = 0
let archeryCharging = false
let archeryBowY = 60
let archeryArrowFlying = false
let archeryArrowX = 30
let archeryArrowY = 60
let archeryArrowVx = 0
let archeryArrowVy = 0
let arrowIndex = 0
let arrowPoints = 0
let arrowWaitUntil = 0
let arrowHitY = 60
let archeryDone = false
let archeryDoneAt = 0
let hitLabel: Label = null
let arrowCountLabel: Label = null
let arrowScoreLabel: Label = null
let arrowHits: number[] = []

// ---------------------------------------------------------------- helpers

function addLabel(text: string, x: number, y: number, color: number, font: image.Font): Label {
    const l = new Label(x, y, color, font)
    l.text = text
    labels.push(l)
    return l
}

function addCenter(text: string, y: number, color: number, font: image.Font): Label {
    const x = Math.floor((W - text.length * font.charWidth) / 2)
    return addLabel(text, x, y, color, font)
}

function setCenterText(l: Label, text: string) {
    if (!l) return
    l.text = text
    l.x = Math.floor((W - text.length * l.font.charWidth) / 2)
}

function blinkPrompt(now: number) {
    if (!promptLabel) return
    promptLabel.text = ((now - promptAt) % 800) < 500 ? promptText : ""
}

function fmtTenths(v: number): string {
    const n = Math.round(v * 10)
    return Math.floor(n / 10) + "." + (n % 10)
}

function totalScore(): number {
    let t = 0
    for (let i = 0; i < scores.length; i++) t += scores[i]
    return t
}

function medalName(t: number): string {
    if (t >= medalGold()) return "GOLD MEDAL"
    if (t >= medalSilver()) return "SILVER MEDAL"
    if (t >= medalBronze()) return "BRONZE MEDAL"
    return "GOOD TRY!"
}

function bestText(i: number): string {
    if (bestScores[i] > 0) return "BEST " + bestScores[i]
    return "BEST --"
}

function loadBests() {
    bestTotal = 0
    for (let i = 0; i < NUM_EVENTS; i++) bestScores[i] = 0
    const q = parseInt(settings.readString(BEST_Q_KEY))
    if (!isNaN(q) && q > 0) quickBestTotal = q
    const raw = settings.readString(BEST_KEY)
    if (!raw) return
    const p = raw.split(";")
    const t = parseInt(p[0])
    if (!isNaN(t) && t > 0) bestTotal = t
    for (let i = 0; i < NUM_EVENTS; i++) {
        const v = i + 1 < p.length ? parseInt(p[i + 1]) : 0
        if (!isNaN(v) && v >= 0 && v <= 100) bestScores[i] = v
    }
}

function saveBests() {
    let s = "" + bestTotal
    for (let i = 0; i < NUM_EVENTS; i++) s += ";" + bestScores[i]
    settings.writeString(BEST_KEY, s)
    settings.writeString(BEST_Q_KEY, "" + quickBestTotal)
}

function loadSound() {
    soundOn = settings.readString(SOUND_KEY) !== "0"
    music.setVolume(soundOn ? 180 : 0)
}

function saveSound() {
    settings.writeString(SOUND_KEY, soundOn ? "1" : "0")
    music.setVolume(soundOn ? 180 : 0)
}

function runEvents(): number {
    return quickPlay ? playOrder.length : NUM_EVENTS
}

function runIndex(): number {
    return quickPlay ? playPos : eventNo
}

function hasNext(): boolean {
    return quickPlay ? playPos + 1 < playOrder.length : eventNo < NUM_EVENTS - 1
}

function eventLabel(): string {
    return "EVENT " + (runIndex() + 1) + " OF " + runEvents()
}

function nextEvent(): void {
    if (quickPlay) {
        playPos += 1
        startIntro(playOrder[playPos])
    } else {
        startIntro(eventNo + 1)
    }
}

function medalGold(): number {
    return quickPlay ? 415 : 1080
}

function medalSilver(): number {
    return quickPlay ? 320 : 830
}

function medalBronze(): number {
    return quickPlay ? 220 : 570
}

function medalPace(t: number): string {
    if (t >= medalGold()) return "GOLD PACE"
    if (t >= medalSilver()) return "SILVER PACE"
    if (t >= medalBronze()) return "BRONZE PACE"
    return "NO MEDAL"
}

function paceText(): string {
    const done = runIndex() + 1
    const left = runEvents() - done
    if (left <= 0 || done <= 0) return ""
    const proj = Math.round(totalScore() * runEvents() / done)
    return left + " LEFT  " + medalPace(proj)
}

function joinNums(a: number[]): string {
    let s = ""
    for (let i = 0; i < a.length; i++) {
        if (i > 0) s += "/"
        s += a[i]
    }
    return s
}

function gameMillis(): number {
    if (paused) return pauseAt - pauseTotal
    return control.millis() - pauseTotal
}

// Every event gets a time limit. If the player stops pressing, the event
// ends with the score it has at that moment. It never hangs.
let eventLimitAt = 0
let limitWarned = false
let limitLabel: Label = null

function startLimit(sec: number) {
    eventLimitAt = gameMillis() + sec * 1000
    limitWarned = false
    // Small countdown in the bottom corner for the last 10 seconds.
    limitLabel = addLabel("", 2, 112, COL_TAN, image.font5)
}

function limitHit(now: number): boolean {
    return eventLimitAt > 0 && now >= eventLimitAt
}

function limitTick(now: number) {
    if (!isPlayPhase()) return
    if (eventLimitAt <= 0) return
    const rem = Math.ceil((eventLimitAt - now) / 1000)
    if (limitLabel) {
        limitLabel.text = rem <= 10 && rem > 0 ? "TIME " + rem : ""
        limitLabel.color = rem <= 3 ? COL_RED : COL_TAN
    }
    if (!limitWarned && now >= eventLimitAt - 5000) {
        limitWarned = true
        music.playTone(900, 70)
    }
}

function isPlayPhase(): boolean {
    return phase === "race" || phase === "hurdles" || phase === "longjump" ||
        phase === "weightlifting" || phase === "archery" || phase === "shooting" ||
        phase === "basketball" || phase === "highjump" || phase === "swimming" ||
        phase === "balance" || phase === "fencing" || phase === "boxing" || phase === "diving"
}

function pauseGame() {
    if (paused) return
    paused = true
    pauseAt = control.millis()
    pauseHold = 0
}

function resumeGame() {
    if (!paused) return
    pauseTotal += control.millis() - pauseAt
    paused = false
    lastMs = 0
}

function restartEvent() {
    paused = false
    pauseTotal += control.millis() - pauseAt
    pauseAt = 0
    pauseHold = 0
    lastMs = 0
    startCountdown(true)
}

function quitToTitle() {
    paused = false
    pauseAt = 0
    pauseTotal = 0
    pauseHold = 0
    lastMs = 0
    toTitle()
}

function clearAll() {
    // The time limit belongs to one event only.
    eventLimitAt = 0
    limitLabel = null
    labels = []
    promptLabel = null
    cdLabel = null
    practiceNameLabel = null
    practiceGoalLabel = null
    sprintTimeLabel = null
    sprintDistLabel = null
    sprintMsgLabel = null
    hurdleCountLabel = null
    hurdleTimeLabel = null
    stumbleLabel = null
    ljSpeedLabel = null
    ljMsgLabel = null
    wlLiftLabel = null
    wlTimeLabel = null
    wlMsgLabel = null
    shShotLabel = null
    shPointLabel = null
    shHitLabel = null
    bbShotLabel = null
    bbPointLabel = null
    bbHitLabel = null
    hjMsgLabel = null
    hjTryLabel = null
    hjClearLabel = null
    swTimeLabel = null
    swDistLabel = null
    swMsgLabel = null
    balMsgLabel = null
    balTimeLabel = null
    balZoneLabel = null
    hitLabel = null
    arrowCountLabel = null
    arrowScoreLabel = null
    if (player) {
        player.destroy()
        player = null
    }
    if (rival) {
        rival.destroy()
        rival = null
    }
    if (arrowSprite) {
        arrowSprite.destroy()
        arrowSprite = null
    }
    for (let i = 0; i < hurdles.length; i++) hurdles[i].destroy()
    hurdles = []
}

// ---------------------------------------------------------------- images

function catImage(orange: boolean, frame: number): Image {
    const body = orange ? COL_ORANGE : COL_LIGHTBLUE
    const img = image.create(16, 16)
    img.drawLine(12, 11, 15, 8, body)
    img.fillRect(5, 8, 8, 6, body)
    img.fillCircle(7, 6, 4, body)
    img.fillTriangle(3, 4, 4, 1, 6, 3, body)
    img.fillTriangle(8, 3, 10, 1, 11, 4, body)
    img.setPixel(5, 5, COL_BLACK)
    img.setPixel(9, 5, COL_BLACK)
    if (frame === 0) {
        img.fillRect(5, 13, 2, 3, body)
        img.fillRect(11, 13, 2, 2, body)
    } else {
        img.fillRect(6, 13, 2, 2, body)
        img.fillRect(10, 13, 2, 3, body)
    }
    return img
}

function swimImage(frame: number): Image {
    const img = image.create(16, 16)
    const body = COL_LIGHTBLUE
    img.fillRect(3, 7, 9, 3, body)
    img.fillCircle(13, 7, 3, body)
    if (frame === 0) {
        img.drawLine(4, 7, 1, 4, COL_WHITE)
        img.drawLine(4, 9, 1, 12, COL_WHITE)
        img.drawLine(2, 8, -1, 6, body)
    } else {
        img.drawLine(4, 7, 1, 10, COL_WHITE)
        img.drawLine(4, 9, 1, 6, COL_WHITE)
        img.drawLine(2, 8, -1, 10, body)
    }
    img.setPixel(14, 6, COL_BLACK)
    return img
}

function hurdleImage(): Image {
    const img = image.create(8, 16)
    img.fillRect(1, 0, 1, 16, COL_WHITE)
    img.fillRect(6, 0, 1, 16, COL_WHITE)
    img.fillRect(0, 0, 8, 2, COL_WHITE)
    img.fillRect(0, 7, 8, 2, COL_RED)
    return img
}

function arrowImage(): Image {
    const img = image.create(12, 5)
    img.drawLine(0, 2, 9, 2, COL_WHITE)
    img.fillTriangle(8, 0, 11, 2, 8, 4, COL_YELLOW)
    img.setPixel(1, 0, COL_RED)
    img.setPixel(1, 4, COL_RED)
    return img
}

// ---------------------------------------------------------------- drawing

function drawRings(target: Image, cy: number, r: number) {
    const colors = [COL_BLUE, COL_BLACK, COL_RED, COL_YELLOW, COL_GREEN]
    const xs = [65, 80, 95, 72, 88]
    const ys = [cy, cy, cy, cy + 7, cy + 7]
    for (let i = 0; i < 5; i++) {
        target.drawCircle(xs[i], ys[i], r, colors[i])
        target.drawCircle(xs[i], ys[i], r - 1, colors[i])
    }
}

function drawEventIcon(target: Image, i: number) {
    if (i === 0) {
        // stopwatch
        target.drawCircle(80, 56, 14, COL_WHITE)
        target.drawCircle(80, 56, 13, COL_WHITE)
        target.fillRect(74, 39, 12, 3, COL_WHITE)
        target.fillRect(78, 36, 4, 3, COL_WHITE)
        target.drawLine(80, 56, 80, 46, COL_RED)
        target.drawLine(80, 56, 87, 61, COL_RED)
    } else if (i === 1) {
        // hurdle
        target.fillRect(64, 48, 32, 3, COL_WHITE)
        target.fillRect(64, 62, 32, 3, COL_RED)
        target.fillRect(66, 48, 2, 18, COL_WHITE)
        target.fillRect(92, 48, 2, 18, COL_WHITE)
    } else if (i === 2) {
        // long jump
        target.fillRect(54, 62, 8, 4, COL_WHITE)
        target.fillRect(62, 66, 40, 8, COL_TAN)
        for (let k = 0; k <= 9; k++) {
            const px = 64 + k * 4
            const py = 58 - Math.round(18 * Math.sin(k / 9 * Math.PI))
            target.setPixel(px, py, COL_YELLOW)
        }
        target.fillCircle(66, 40, 3, COL_ORANGE)
    } else if (i === 3) {
        // barbell
        target.fillRect(52, 54, 56, 3, COL_WHITE)
        target.fillRect(48, 46, 6, 19, COL_RED)
        target.fillRect(106, 46, 6, 19, COL_RED)
        target.fillRect(44, 44, 4, 23, COL_BLUE)
        target.fillRect(112, 44, 4, 23, COL_BLUE)
    } else if (i === 4) {
        // archery target
        target.fillCircle(84, 56, 16, COL_WHITE)
        target.fillCircle(84, 56, 12, COL_TEAL)
        target.fillCircle(84, 56, 8, COL_BLUE)
        target.fillCircle(84, 56, 4, COL_RED)
        target.fillCircle(84, 56, 2, COL_YELLOW)
        target.drawLine(50, 56, 68, 56, COL_TAN)
        target.drawLine(46, 52, 50, 56, COL_TAN)
        target.drawLine(46, 60, 50, 56, COL_TAN)
    } else if (i === 5) {
        // shooting target
        target.fillRect(74, 30, 12, 34, COL_WHITE)
        target.drawCircle(80, 44, 9, COL_RED)
        target.drawCircle(80, 44, 6, COL_BLUE)
        target.fillCircle(80, 44, 2, COL_YELLOW)
        target.drawLine(70, 66, 90, 66, COL_TAN)
        target.drawLine(80, 64, 80, 76, COL_TAN)
        // crosshair
        target.drawLine(58, 44, 66, 44, COL_GREEN)
        target.drawLine(62, 40, 62, 48, COL_GREEN)
    } else if (i === 6) {
        // basketball hoop
        target.fillRect(96, 26, 30, 18, COL_WHITE)
        target.fillRect(103, 44, 16, 2, COL_ORANGE)
        target.fillRect(103, 46, 16, 1, COL_ORANGE)
        target.fillCircle(88, 62, 7, COL_ORANGE)
        target.drawLine(85, 56, 91, 68, COL_BROWN)
        target.drawLine(91, 56, 85, 68, COL_BROWN)
    } else if (i === 7) {
        // high jump
        target.fillRect(60, 30, 3, 40, COL_NAVY)
        target.fillRect(97, 30, 3, 40, COL_NAVY)
        target.fillRect(56, 44, 48, 2, COL_WHITE)
        target.fillRect(54, 68, 52, 6, COL_BLUE)
    } else if (i === 8) {
        // swimming
        target.fillRect(44, 72, 72, 4, COL_LIGHTBLUE)
        for (let k = 0; k < 6; k++) target.drawLine(48 + k * 12, 74, 54 + k * 12, 74, COL_WHITE)
        target.fillCircle(72, 56, 5, COL_ORANGE)
        target.fillRect(78, 54, 10, 4, COL_ORANGE)
        target.drawLine(84, 52, 94, 46, COL_ORANGE)
    } else if (i === 9) {
        // gymnastics
        target.fillRect(52, 72, 56, 4, COL_TAN)
        target.fillRect(66, 52, 4, 20, COL_ORANGE)
        target.fillCircle(68, 46, 6, COL_ORANGE)
        target.drawLine(62, 40, 74, 34, COL_ORANGE)
        target.drawLine(74, 40, 62, 34, COL_ORANGE)
    } else if (i === 10) {
        // fencing
        target.fillRect(0, 76, W, 3, COL_TAN)
        target.fillCircle(54, 54, 7, COL_BLUE)
        target.fillRect(49, 61, 10, 15, COL_BLUE)
        target.fillCircle(106, 54, 7, COL_RED)
        target.fillRect(101, 61, 10, 15, COL_RED)
        target.drawLine(62, 56, 99, 50, COL_WHITE)
        target.fillCircle(62, 56, 2, COL_YELLOW)
    } else if (i === 11) {
        // boxing
        target.drawLine(50, 64, 110, 64, COL_RED)
        target.drawLine(50, 71, 110, 71, COL_BLUE)
        target.fillCircle(68, 50, 9, COL_BLUE)
        target.fillCircle(94, 50, 9, COL_RED)
        target.fillRect(60, 56, 16, 4, COL_BLUE)
        target.fillRect(86, 56, 16, 4, COL_RED)
    } else {
        // diving
        target.fillRect(44, 50, 34, 3, COL_BROWN)
        target.fillRect(74, 50, 3, 24, COL_BROWN)
        target.fillCircle(58, 43, 4, COL_YELLOW)
        target.fillRect(56, 47, 4, 3, COL_YELLOW)
        target.fillRect(0, 74, W, 3, COL_BLUE)
    }
}

function drawTrack(target: Image) {
    target.fillRect(0, 0, W, 68, COL_LIGHTBLUE)
    target.fillRect(0, 58, W, 10, COL_BLUE)
    target.fillRect(16, 28, 24, 8, COL_WHITE)
    target.fillRect(96, 34, 30, 8, COL_WHITE)
    target.fillRect(0, 68, W, 44, COL_BROWN)
    target.drawLine(0, 68, W - 1, 68, COL_TAN)
    target.drawLine(0, 80, W - 1, 80, COL_TAN)
    target.drawLine(0, 92, W - 1, 92, COL_TAN)
    target.drawLine(0, 104, W - 1, 104, COL_TAN)
    target.drawLine(20, 68, 20, 111, COL_WHITE)
    for (let y = 68; y < 112; y += 4) {
        target.fillRect(140, y, 4, 2, COL_WHITE)
    }
}

function drawHurdleField(target: Image) {
    target.fillRect(0, 0, W, 100, COL_LIGHTBLUE)
    target.fillRect(0, 88, W, 12, COL_BLUE)
    target.fillRect(24, 28, 28, 8, COL_WHITE)
    target.fillRect(100, 34, 32, 8, COL_WHITE)
    target.fillRect(0, 100, W, 20, COL_BROWN)
    target.drawLine(0, 100, W - 1, 100, COL_GREEN)
    const off = Math.floor(groundScroll) % 16
    for (let x = W - off; x > -16; x -= 16) {
        target.fillRect(x, 112, 8, 2, COL_TAN)
    }
    for (let i = 0; i < 20; i++) {
        target.setPixel((i * 17 + 6) % W, 22 + (i % 4) * 6, i % 2 === 0 ? COL_NAVY : COL_PURPLE)
    }
}

function drawLongJumpField(target: Image) {
    target.fillRect(0, 0, W, 92, COL_LIGHTBLUE)
    target.fillRect(0, 78, W, 14, COL_BLUE)
    target.fillRect(20, 30, 26, 8, COL_WHITE)
    target.fillRect(92, 36, 30, 8, COL_WHITE)
    target.fillRect(0, 92, W, 28, COL_GREEN)
    target.fillRect(0, 100, W, 20, COL_BROWN)
    target.fillRect(LJ_FOUL_X, 100, W - LJ_FOUL_X, 20, COL_TAN)
    for (let i = 1; i <= 3; i++) target.fillRect(LJ_FOUL_X + i * 14, 100, 1, 20, COL_BROWN)
    target.fillRect(LJ_BOARD_X, 100, LJ_FOUL_X - LJ_BOARD_X, 20, COL_WHITE)
    // a foul makes the board flash red
    if (ljFoul && ljDone && (gameMillis() % 300) < 150) {
        target.fillRect(LJ_BOARD_X, 100, LJ_FOUL_X - LJ_BOARD_X, 20, COL_RED)
    }
    for (let i = 0; i < 8; i++) {
        target.setPixel(8 + i * 7, 96, COL_TAN)
    }
    // angle gauge, only while the angle is being picked
    if (ljSetting) {
        const span = LJ_ANGLE_MAX - LJ_ANGLE_MIN
        const toX = (deg: number) => 68 + Math.round((deg - LJ_ANGLE_MIN) * 85 / span)
        target.fillRect(66, 104, 90, 15, COL_BLACK)
        target.fillRect(68, 106, 86, 11, COL_NAVY)
        target.fillRect(toX(43), 106, toX(47) - toX(43), 11, COL_GREEN)
        target.fillRect(toX(ljAngle), 103, 2, 17, COL_YELLOW)
    }
}

function drawBarbell(target: Image) {
    const y = Math.floor(100 - wlCharge * 62)
    target.fillRect(46, y, 68, 3, COL_WHITE)
    target.fillCircle(44, y + 1, 8, COL_RED)
    target.fillCircle(116, y + 1, 8, COL_RED)
    target.fillCircle(44, y + 1, 4, COL_BLUE)
    target.fillCircle(116, y + 1, 4, COL_BLUE)
}

function drawWeightRoom(target: Image) {
    target.fillRect(0, 0, W, 104, COL_TAN)
    target.fillRect(0, 0, W, 24, COL_BROWN)
    for (let x = 0; x < W; x += 24) target.fillRect(x, 24, 1, 80, COL_BROWN)
    target.fillRect(0, 104, W, 16, COL_BROWN)
    target.drawLine(0, 104, W - 1, 104, COL_TAN)
    target.fillRect(24, 40, 3, 64, COL_NAVY)
    target.fillRect(133, 40, 3, 64, COL_NAVY)
    target.fillRect(20, 36, 11, 5, COL_NAVY)
    target.fillRect(129, 36, 11, 5, COL_NAVY)
}

function drawArcheryRange(target: Image) {
    target.fillRect(0, 0, W, 104, COL_LIGHTBLUE)
    target.fillRect(0, 88, W, 16, COL_BLUE)
    target.fillRect(20, 28, 26, 8, COL_WHITE)
    target.fillRect(100, 34, 28, 8, COL_WHITE)
    target.fillRect(0, 104, W, 16, COL_GREEN)
    target.drawLine(0, 104, W - 1, 104, COL_TEAL)

    // stand
    target.drawLine(134, Math.floor(targetY) + 17, 134, 104, COL_BROWN)

    // target rings
    target.fillCircle(134, targetY, 17, COL_WHITE)
    target.fillCircle(134, targetY, 13, COL_TEAL)
    target.fillCircle(134, targetY, 9, COL_BLUE)
    target.fillCircle(134, targetY, 5, COL_RED)
    target.fillCircle(134, targetY, 2, COL_YELLOW)

    // arrow flight
    if (archeryArrowFlying) {
        target.fillCircle(Math.round(archeryArrowX), Math.round(archeryArrowY), 2, COL_YELLOW)
    }

    // show the real arrow arc, so the aim line matches the shot
    if (!archeryArrowFlying && !archeryDone) {
        const p = archeryCharging ? archeryPower : 0.55
        const avx = 180 + p * 100
        const avy = -(60 + p * 45)
        for (let x = 38; x <= 126; x += 6) {
            const t = (x - 30) / avx
            const y = archeryBowY + avy * t + 0.5 * 350 * t * t
            if (y >= 4 && y <= 104) target.setPixel(x, Math.round(y), COL_PURPLE)
        }

        // Aim help: the purple ring shows where the moving target will be when
        // the arrow arrives. The yellow cross is where the arrow will arrive.
        // Put the cross inside the ring to hit the center.
        // Step the arrow like the real game loop (30 frames a second), so the
        // cross sits where the arrow really lands.
        const fdt = 1 / 30
        let fx = 30
        let fy = archeryBowY
        let fvy = avy
        let tf = 0
        while (fx < 132) {
            fx += avx * fdt
            fy += fvy * fdt
            fvy += 350 * fdt
            tf += fdt
        }
        const ay = Math.round(fy)
        const spd = 1.6 + arrowIndex * 0.22
        const tt = (gameMillis() + tf * 1000 - archeryStart) / 1000
        const ty = Math.round(60 + 24 * Math.sin(tt * spd))
        if (ty >= 3 && ty <= 101) {
            target.drawCircle(134, ty, 5, COL_PURPLE)
            target.setPixel(134, ty, COL_PURPLE)
        }
        if (ay >= 1 && ay <= 103) {
            target.drawLine(131, ay, 137, ay, COL_YELLOW)
            target.setPixel(134, ay - 1, COL_YELLOW)
            target.setPixel(134, ay + 1, COL_YELLOW)
        }
    }

    // power bar
    if (archeryCharging) {
        target.fillRect(50, 108, 60, 6, COL_NAVY)
        target.fillRect(52, 110, Math.round(56 * archeryPower), 2, COL_YELLOW)
        target.fillRect(52 + Math.round(56 * 0.55), 108, 2, 6, COL_GREEN)
    }

    // bow at the aim height
    const by = Math.round(archeryBowY)
    target.drawLine(28, by - 8, 24, by - 4, COL_TAN)
    target.drawLine(24, by - 4, 22, by, COL_TAN)
    target.drawLine(22, by, 24, by + 4, COL_TAN)
    target.drawLine(24, by + 4, 28, by + 8, COL_TAN)
    target.drawLine(28, by - 8, 26, by, COL_WHITE)
    target.drawLine(26, by, 28, by + 8, COL_WHITE)
    if (!archeryArrowFlying && !archeryDone) target.drawLine(24, by, 34, by, COL_WHITE)

    // last arrow hit marker
    if (arrowIndex > 0) {
        target.drawCircle(134, arrowHitY, 1, COL_BLACK)
    }
}

function drawShootingRange(target: Image) {
    target.fillRect(0, 0, W, 96, COL_LIGHTBLUE)
    target.fillRect(0, 80, W, 16, COL_BLUE)
    target.fillRect(18, 30, 24, 8, COL_WHITE)
    target.fillRect(104, 36, 28, 8, COL_WHITE)
    target.fillRect(0, 96, W, 24, COL_BROWN)
    target.drawLine(0, 96, W - 1, 96, COL_TAN)

    // target card
    target.fillRect(shTargetX - 9, 34, 18, 52, COL_WHITE)
    target.drawCircle(shTargetX, 60, 8, COL_RED)
    target.drawCircle(shTargetX, 60, 5, COL_BLUE)
    target.drawCircle(shTargetX, 60, 2, COL_YELLOW)
    target.fillRect(shTargetX - 1, 86, 2, 10, COL_TAN)

    // crosshair
    target.drawLine(shX - 8, 60, shX - 3, 60, COL_GREEN)
    target.drawLine(shX + 3, 60, shX + 8, 60, COL_GREEN)
    target.drawLine(shX, 52, shX, 55, COL_GREEN)
    target.drawLine(shX, 65, shX, 68, COL_GREEN)
}

function drawCourt(target: Image) {
    target.fillRect(0, 0, W, 92, COL_LIGHTBLUE)
    target.fillRect(0, 76, W, 16, COL_BLUE)
    target.fillRect(0, 92, W, 28, COL_TAN)
    target.drawLine(0, 92, W - 1, 92, COL_WHITE)
    target.drawLine(0, 96, 92, 96, COL_RED)

    // hoop
    target.fillRect(134, 20, 3, 60, COL_NAVY)
    target.fillRect(112, 20, 22, 16, COL_WHITE)
    target.fillRect(104, 36, 18, 2, COL_ORANGE)
    target.fillRect(104, 38, 1, 8, COL_ORANGE)
    target.fillRect(121, 38, 1, 8, COL_ORANGE)

    // ball
    target.fillCircle(Math.round(bbBallX), Math.round(bbBallY), 5, COL_ORANGE)
    target.drawLine(Math.round(bbBallX) - 4, Math.round(bbBallY), Math.round(bbBallX) + 4, Math.round(bbBallY), COL_BROWN)

    // jumper
    target.fillCircle(60, Math.round(bbPlayerY) - 10, 4, COL_YELLOW)
    target.fillRect(58, Math.round(bbPlayerY) - 6, 4, 8, COL_BLUE)
}

function drawHighJump(target: Image) {
    target.fillRect(0, 0, W, 92, COL_LIGHTBLUE)
    target.fillRect(0, 76, W, 16, COL_BLUE)
    target.fillRect(14, 28, 26, 8, COL_WHITE)
    target.fillRect(98, 34, 30, 8, COL_WHITE)
    target.fillRect(0, 92, W, 28, COL_GREEN)
    target.fillRect(0, 100, W, 20, COL_BROWN)
    target.fillRect(104, 96, 36, 10, COL_LIGHTBLUE)
    // stands
    target.fillRect(110, 28, 2, 68, COL_NAVY)
    target.fillRect(124, 28, 2, 68, COL_NAVY)
    // bar
    target.fillRect(110, hjBarY, 16, 2, COL_WHITE)
    target.setPixel(109, hjBarY, COL_RED)
    target.setPixel(126, hjBarY, COL_RED)
}

function drawPool(target: Image) {
    const now = gameMillis()
    // sky
    target.fillRect(0, 0, W, 44, COL_LIGHTBLUE)
    for (let i = 0; i < 4; i++) {
        const cx = (i * 47 + Math.floor(now / 80)) % (W + 40) - 20
        target.fillCircle(cx, 18 + (i % 3) * 8, 6, COL_WHITE)
        target.fillCircle(cx + 8, 16 + (i % 3) * 8, 5, COL_WHITE)
        target.fillCircle(cx - 6, 20 + (i % 3) * 8, 4, COL_WHITE)
    }
    target.fillRect(0, 40, W, 4, COL_WHITE)

    // pool
    target.fillRect(0, 44, W, 68, COL_BLUE)
    for (let y = 48; y < 112; y += 12) {
        for (let x = 0; x < W; x += 16) {
            target.drawLine(x, y, x + 8, y, COL_LIGHTBLUE)
        }
    }
    // moving water shimmer
    const off = Math.floor(now / 60) % 16
    for (let x = -off; x < W; x += 16) {
        target.setPixel(x, 56, COL_WHITE)
        target.setPixel(x + 3, 82, COL_WHITE)
    }
    target.drawLine(0, 66, W - 1, 66, COL_WHITE)
    target.drawLine(0, 92, W - 1, 92, COL_WHITE)
    target.fillRect(0, 112, W, 8, COL_NAVY)
    target.fillRect(150, 40, 3, 74, COL_RED)
    target.fillRect(3, 40, 3, 74, COL_RED)

    // turn timing bar
    if (phase === "swimming" && swTurning) {
        target.fillRect(28, 28, 104, 8, COL_NAVY)
        target.fillRect(30, 30, 100, 4, COL_WHITE)
        target.fillRect(68, 28, 24, 8, COL_GREEN)
        const mx = 30 + Math.round(swTurnProgress * 100)
        target.fillRect(mx - 2, 26, 4, 12, COL_YELLOW)
    }

    // speed lines
    if (swSpeed > 28 && !swTurning) {
        for (let i = 0; i < 4; i++) {
            const lx = Math.round(20 + swDist * 2.5) - 12 - i * 6
            target.drawLine(lx, 60 + i * 2, lx - 8, 60 + i * 2, COL_WHITE)
        }
    }

    // rival
    const rx = Math.round(20 + swRivalDist * 2.5)
    target.fillRect(rx - 2, 70, 4, 4, COL_GREEN)
    target.fillCircle(rx, 68, 3, COL_GREEN)
    if ((now % 400) < 200) {
        target.drawLine(rx - 3, 64, rx - 6, 62, COL_GREEN)
    } else {
        target.drawLine(rx - 3, 64, rx - 6, 66, COL_GREEN)
    }

    // splash
    if (now - swSplashT < 260) {
        const age = now - swSplashT
        const px = Math.round(20 + swDist * 2.5)
        for (let i = 0; i < 5; i++) {
            const a = age + i * 30
            const r = 2 + (a / 60)
            target.setPixel(px - 4 + i * 2, 72 - Math.floor(a / 40), COL_WHITE)
            target.setPixel(px - 2 + i, 74 - Math.floor(a / 50), COL_LIGHTBLUE)
        }
    }

    // stamina bar
    target.print("STA", 4, 105, COL_WHITE, image.font5)
    target.print("FAT", 68, 105, COL_WHITE, image.font5)
    target.fillRect(4, 114, 60, 4, COL_NAVY)
    target.fillRect(6, 115, Math.round(56 * swStamina), 2, COL_YELLOW)
    // fatigue bar
    target.fillRect(68, 114, 60, 4, COL_NAVY)
    target.fillRect(70, 115, Math.round(56 * swFatigue), 2, COL_RED)
}

function drawGymFloor(target: Image) {
    target.fillRect(0, 0, W, 100, COL_PURPLE)
    target.fillRect(0, 0, W, 24, COL_NAVY)
    target.fillRect(0, 100, W, 20, COL_TAN)
    target.drawLine(0, 100, W - 1, 100, COL_BROWN)
    target.fillRect(0, 60, W, 40, COL_PURPLE)
    // beam
    target.fillRect(24, 92, 112, 4, COL_TAN)
    // gauge
    target.fillRect(34, 106, 92, 9, COL_NAVY)
    target.fillRect(36, 108, 88, 5, COL_BLACK)
    target.fillRect(74, 108, 12, 5, COL_GREEN)
    const mx = Math.round(80 + balVal * 0.4)
    target.fillRect(mx - 1, 105, 3, 11, COL_YELLOW)
}

function drawBackdrop(target: Image) {
    if (phase === "title") {
        drawRings(target, 50, 7)
        target.drawTransparentImage(catImage(true, 0), 72, 70)
    } else if (phase === "intro") {
        drawEventIcon(target, eventNo)
    } else if (phase === "race") {
        drawTrack(target)
    } else if (phase === "hurdles") {
        drawHurdleField(target)
    } else if (phase === "longjump") {
        drawLongJumpField(target)
    } else if (phase === "weightlifting") {
        drawWeightRoom(target)
    } else if (phase === "archery") {
        drawArcheryRange(target)
    } else if (phase === "shooting") {
        drawShootingRange(target)
    } else if (phase === "basketball") {
        drawCourt(target)
    } else if (phase === "highjump") {
        drawHighJump(target)
    } else if (phase === "swimming") {
        drawPool(target)
    } else if (phase === "balance") {
        drawGymFloor(target)
    } else if (phase === "fencing") {
        drawFencing(target)
    } else if (phase === "boxing") {
        drawBoxing(target)
    } else if (phase === "diving") {
        drawDiving(target)
    }
}

// ---------------------------------------------------------------- screens

function toTitle() {
    phase = "title"
    practiceMode = false
    unscored = false
    clearAll()
    scene.setBackgroundColor(COL_WHITE)
    const titleFont = image.scaledFont(image.font8, 2)
    addCenter("MEOWBIT", 2, COL_BLACK, titleFont)
    addCenter("OLYMPICS", 20, COL_BLACK, titleFont)
    addCenter(NUM_EVENTS + " EVENTS - " + (NUM_EVENTS * 100) + " POINTS", 90, COL_BLACK, image.font5)
    quickPlay = false
    const saved = hasSave()
    promptText = saved ? "A RESUME   B MENU" : "A START   B MENU"
    promptLabel = addCenter(promptText, 100, COL_RED, image.font5)
    promptAt = gameMillis()
    if (saved) addCenter("DOWN: NEW GAME", 110, COL_BLUE, image.font5)
    inputLockUntil = gameMillis() + 300
}

function startIntro(i: number) {
    eventNo = i
    unscored = false
    phase = "intro"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    addCenter(eventLabel(), 6, COL_LIGHTBLUE, image.font5)
    addCenter(EVENT_NAMES[i], 18, COL_YELLOW, image.font8)
    addCenter(EVENT_HINT1[i], 88, COL_WHITE, image.font5)
    addCenter(EVENT_HINT2[i], 96, COL_WHITE, image.font5)
    addCenter("GOAL: " + EVENT_TARGETS[i], 64, COL_GREEN, image.font5)
    // Quick play scores are not saved, so do not show the 13 event best here.
    if (quickPlay) addCenter("NO RECORD IN QUICK PLAY", 76, COL_TAN, image.font5)
    else addCenter(bestText(i) + "  MAX 100", 76, COL_TAN, image.font5)
    promptText = practiceMode ? "A START   B MENU" : "A START   B PRACTICE"
    promptLabel = addCenter(promptText, 106, COL_LIGHTBLUE, image.font5)
    promptAt = gameMillis()
    inputLockUntil = gameMillis() + 300
}

function beginEvent(i: number) {
    if (i === 0) beginSprint()
    else if (i === 1) beginHurdles()
    else if (i === 2) beginLongJump()
    else if (i === 3) beginWeightlifting()
    else if (i === 4) beginArchery()
    else if (i === 5) beginShooting()
    else if (i === 6) beginBasketball()
    else if (i === 7) beginHighJump()
    else if (i === 8) beginSwimming()
    else if (i === 9) beginGymnastics()
    else if (i === 10) beginFencing()
    else if (i === 11) beginBoxing()
    else beginDiving()
}

function showResult(i: number, sc: number, detail: string, breakdown: string = "") {
    const scored = !practiceMode && !unscored
    let newBest = false
    if (scored) {
        scores[i] = sc
        // Quick play stays out of the 13 event records.
        if (!quickPlay && sc > bestScores[i]) {
            bestScores[i] = sc
            newBest = true
            saveBests()
        }
    }
    eventNo = i
    phase = "result"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    if (practiceMode || unscored) addCenter("PRACTICE RESULT", 6, COL_LIGHTBLUE, image.font5)
    else addCenter((quickPlay ? "QUICK " + (playPos + 1) + "/" + playOrder.length : "EVENT " + (i + 1)) + " RESULT", 6, COL_LIGHTBLUE, image.font5)
    addCenter(EVENT_NAMES[i], 18, COL_YELLOW, image.font8)
    addCenter(detail, 34, COL_WHITE, image.font5)
    if (breakdown !== "") addCenter(breakdown, 43, COL_LIGHTBLUE, image.font5)
    addCenter("SCORE " + sc, 53, COL_WHITE, image.font8)
    if (quickPlay) addCenter("NO RECORD IN QUICK PLAY", 63, COL_TAN, image.font5)
    else addCenter(newBest ? "NEW BEST!" : bestText(i), 63, newBest ? COL_GREEN : COL_TAN, image.font5)
    if (scored) addCenter("TOTAL " + totalScore() + " / " + (runEvents() * 100), 72, COL_TAN, image.font5)
    if (scored && paceText() !== "") addCenter(paceText(), 82, COL_LIGHTBLUE, image.font5)
    addCenter(sc >= 100 ? "GOAL MET!" : scoreWord(sc), 92, COL_GREEN, image.font5)
    if (unscored) {
        promptText = "A RETRY   B BACK"
    } else if (practiceMode) {
        promptText = i < NUM_EVENTS - 1 ? "A NEXT   B MENU" : "A MENU"
    } else {
        promptText = hasNext() ? "A NEXT   B RETRY" : "A MEDAL   B RETRY"
        if (!quickPlay) {
            if (hasNext()) writeSave(i + 1)
            else clearSave()
        }
        addCenter("DOWN: QUIT", 110, COL_TAN, image.font5)
    }
    promptLabel = addCenter(promptText, 100, COL_WHITE, image.font5)
    promptAt = gameMillis()
    inputLockUntil = gameMillis() + 650
}

function scoreRow(n: number, id: number, sc: number): string {
    let s = n + " " + EVENT_SHORT[id]
    while (s.length < 10) s += " "
    return s + sc
}

function finalRow(i: number): string {
    return scoreRow(i + 1, i, scores[i])
}

function toFinal() {
    phase = "final"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    const t = totalScore()
    const best = quickPlay ? quickBestTotal : bestTotal
    let newTotal = false
    if (t > best) {
        if (quickPlay) quickBestTotal = t
        else bestTotal = t
        newTotal = true
        saveBests()
    }
    addCenter("TOTAL " + t + "/" + (runEvents() * 100) + "  GOLD " + medalGold(), 2, COL_LIGHTBLUE, image.font5)
    addCenter("SILVER " + medalSilver() + "  BRONZE " + medalBronze(), 10, COL_TAN, image.font5)
    if (quickPlay) {
        for (let k = 0; k < playOrder.length; k++) {
            addLabel(scoreRow(k + 1, playOrder[k], scores[playOrder[k]]), 2, 20 + k * 9, COL_WHITE, image.font5)
        }
    } else {
        for (let i = 0; i < 7; i++) addLabel(finalRow(i), 2, 20 + i * 9, COL_WHITE, image.font5)
        for (let i = 7; i < NUM_EVENTS; i++) addLabel(finalRow(i), 81, 20 + (i - 7) * 9, COL_WHITE, image.font5)
    }
    addCenter(medalName(t), 86, COL_YELLOW, image.font8)
    addCenter(newTotal ? "NEW BEST TOTAL!" : "BEST TOTAL " + best, 96, newTotal ? COL_GREEN : COL_TAN, image.font5)
    promptText = "PRESS A TO PLAY AGAIN"
    promptLabel = addCenter(promptText, 108, COL_LIGHTBLUE, image.font5)
    promptAt = gameMillis()
    inputLockUntil = gameMillis() + 900
    music.playTone(523, 100)
    music.playTone(659, 100)
    music.playTone(784, 160)
}

// ---------------------------------------------------------------- sprint

function beginSprint() {
    phase = "race"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    raceStart = gameMillis() + 900
    sprintDist = 0
    sprintSpeed = 0
    sprintTime = 0
    finishTime = 0
    lastTap = ""
    runFrame = 0
    runTimer = 0
    sprintDone = false
    player = sprites.create(catImage(true, 0), SpriteKind.Runner)
    player.setPosition(22, 88)
    rival = sprites.create(catImage(false, 0), SpriteKind.Rival)
    rival.setPosition(22, 100)

    addCenter("100M SPRINT", 4, COL_YELLOW, image.font8)
    sprintTimeLabel = addLabel("TIME 0.0", 4, 16, COL_WHITE, image.font5)
    sprintDistLabel = addLabel("0M", 132, 16, COL_WHITE, image.font5)
    sprintMsgLabel = addCenter("READY...", 58, COL_WHITE, image.font8)
    addCenter("TAP A / B", 26, COL_WHITE, image.font5)
    startLimit(30)
}

function sprintTap(btn: string) {
    if (btn === lastTap) sprintSpeed += 2.0
    else sprintSpeed += 3.5
    lastTap = btn
    if (sprintSpeed > 20) sprintSpeed = 20
    runFrame = 1 - runFrame
    player.setImage(catImage(true, runFrame))
    music.playTone(btn === "A" ? 880 : 990, 15)
}

function sprintScore(t: number): number {
    if (t <= 6) return 100
    if (t <= 7.5) return 90
    if (t <= 9) return 80
    if (t <= 11) return 65
    if (t <= 13) return 50
    return 35
}

function updateSprint(now: number, pressA: boolean, pressB: boolean, dt: number) {
    if (limitHit(now)) {
        const t = Math.max(0, (now - raceStart) / 1000)
        showResult(0, sprintScore(t), "TIME " + fmtTenths(t) + "S", "NO FINISH")
        return
    }
    if (now < raceStart) {
        sprintMsgLabel.text = "READY..."
        return
    }

    const t = (now - raceStart) / 1000
    if (t < 0.6) sprintMsgLabel.text = "GO!"
    else sprintMsgLabel.text = ""

    if (pressA) sprintTap("A")
    if (pressB) sprintTap("B")

    sprintSpeed -= sprintSpeed * 0.95 * dt
    if (sprintSpeed < 0) sprintSpeed = 0
    sprintDist += sprintSpeed * dt
    sprintTime = t

    if (sprintDist >= 100) {
        sprintDist = 100
        sprintDone = true
        finishTime = sprintTime
        music.playTone(880, 120)
        showResult(0, sprintScore(finishTime), "TIME " + fmtTenths(finishTime) + "S")
        return
    }

    player.x = Math.round(22 + sprintDist * 1.16)
    const rivalDist = Math.min(100, t * 10)
    rival.x = Math.round(22 + rivalDist * 1.16)

    runTimer += dt
    if (runTimer >= 0.1) {
        runTimer = 0
        runFrame = 1 - runFrame
        player.setImage(catImage(true, runFrame))
        rival.setImage(catImage(false, runFrame))
    }

    sprintTimeLabel.text = "TIME " + fmtTenths(t)
    sprintDistLabel.text = Math.floor(sprintDist) + "M"
}

// ---------------------------------------------------------------- hurdles

function hurdleScore(t: number): number {
    if (t <= 12) return 100
    if (t <= 13) return 90
    if (t <= 14.5) return 80
    if (t <= 16.5) return 65
    if (t <= 19) return 50
    return 35
}

function beginHurdles() {
    phase = "hurdles"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    hurdleSpeed = 55
    hurdlesSpawned = 0
    hurdlesCleared = 0
    spawnGap = 140
    hurdleTap = ""
    hurdleStart = gameMillis() + 800
    hurdleTime = 0
    stumble = 0
    jumpVy = 0
    onGround = true
    groundScroll = 0
    hurdlesDone = false
    hurdlesDoneAt = 0
    player = sprites.create(catImage(true, 0), SpriteKind.Runner)
    player.setPosition(36, 92)

    addCenter("HURDLES", 4, COL_YELLOW, image.font8)
    hurdleCountLabel = addLabel("HURDLES 0 / 10", 4, 16, COL_WHITE, image.font5)
    hurdleTimeLabel = addLabel("TIME 0.0", 110, 16, COL_WHITE, image.font5)
    stumbleLabel = addCenter("", 64, COL_RED, image.font8)
    addCenter("A / B RUN, UP JUMP", 26, COL_WHITE, image.font5)
    startLimit(40)
}

function updateHurdles(now: number, pressA: boolean, pressB: boolean, pressUp: boolean, dt: number) {
    if (hurdlesDone) {
        if (now >= hurdlesDoneAt) {
            showResult(1, hurdleScore(hurdleTime), "TIME " + fmtTenths(hurdleTime) + "S")
        }
        return
    }

    if (limitHit(now)) {
        showResult(1, hurdleScore(Math.max(0.1, hurdleTime)), "TIME " + fmtTenths(hurdleTime) + "S", "NO FINISH")
        return
    }

    if (now < hurdleStart) {
        stumbleLabel.text = "READY..."
        return
    }

    hurdleTime = (now - hurdleStart) / 1000
    hurdleTimeLabel.text = "TIME " + fmtTenths(hurdleTime)

    if (pressA || pressB) {
        const btn = pressA ? "A" : "B"
        hurdleSpeed += btn === hurdleTap ? 2 : 6
        hurdleTap = btn
        if (hurdleSpeed > 120) hurdleSpeed = 120
    }

    if (pressUp && onGround) {
        jumpVy = -210
        onGround = false
        music.playTone(600, 25)
    }
    if (!onGround) {
        jumpVy += 700 * dt
        player.y += jumpVy * dt
        if (player.y >= 92) {
            player.y = 92
            jumpVy = 0
            onGround = true
        }
    }

    let moveSpeed = hurdleSpeed
    if (stumble > 0) {
        stumble -= dt
        moveSpeed = 45
    } else {
        hurdleSpeed -= (hurdleSpeed - 55) * 0.7 * dt
    }

    if (hurdlesSpawned < 10) {
        spawnGap -= moveSpeed * dt
        if (spawnGap <= 0) {
            const h = sprites.create(hurdleImage(), SpriteKind.Hurdle)
            h.setPosition(170, 92)
            hurdles.push(h)
            hurdlesSpawned += 1
            spawnGap = 115
        }
    }

    for (let i = hurdles.length - 1; i >= 0; i--) {
        const h = hurdles[i]
        h.x -= moveSpeed * dt
        if (h.x < 20) {
            h.destroy()
            hurdles.splice(i, 1)
            hurdlesCleared += 1
            music.playTone(780, 25)
        } else if (Math.abs(h.x - player.x) < 10 && player.bottom > h.top) {
            h.destroy()
            hurdles.splice(i, 1)
            stumble = 0.5
            music.playTone(120, 120)
        }
    }

    groundScroll += moveSpeed * dt
    runTimer += dt
    if (runTimer >= 0.1) {
        runTimer = 0
        runFrame = 1 - runFrame
        player.setImage(catImage(true, runFrame))
    }

    hurdleCountLabel.text = "HURDLES " + hurdlesCleared + " / 10"
    stumbleLabel.text = stumble > 0 ? "STUMBLE!" : ""

    if (hurdlesSpawned >= 10 && hurdles.length === 0) {
        hurdlesDone = true
        hurdlesDoneAt = now + 800
        stumbleLabel.text = "FINISH!"
        hurdleCountLabel.text = "HURDLES " + hurdlesCleared + " / 10"
        hurdleTimeLabel.text = "TIME " + fmtTenths(hurdleTime)
        music.playTone(880, 100)
    }
}

// ---------------------------------------------------------------- long jump

function loadLJBest() {
    ljBest = 0
    const raw = settings.readString(LJ_BEST_KEY)
    if (!raw) return
    const p = raw.split(";")
    const d = parseInt(p[0])
    const a = parseInt(p[1])
    if (!isNaN(d) && d > 0) ljBest = d / 10
    if (!isNaN(a) && a >= LJ_ANGLE_MIN && a <= LJ_ANGLE_MAX) ljBestAngle = a
}

function saveLJBest() {
    settings.writeString(LJ_BEST_KEY, "" + Math.round(ljBest * 10) + ";" + Math.round(ljBestAngle))
}

function ljScore(m: number): number {
    if (m >= 9.0) return 100
    if (m >= 8.4) return 90
    if (m >= 7.4) return 80
    if (m >= 6.0) return 65
    if (m >= 4.5) return 50
    return 35
}

function beginLongJump() {
    phase = "longjump"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    ljSpeed = 0
    ljAir = false
    ljVy = 0
    ljDone = false
    ljDoneAt = 0
    ljDist = 0
    ljFoul = false
    ljTap = ""
    ljVx = 0
    ljBonus = 0
    // Wind blows with the jump (>>>) or against it (<<<), or not at all.
    ljWind = (randint(0, 2) - 1) * 2
    // Start from the angle of the last attempt.
    loadLJBest()
    ljAngle = ljLastAngle
    if (ljAngle < LJ_ANGLE_MIN) ljAngle = LJ_ANGLE_MIN
    if (ljAngle > LJ_ANGLE_MAX) ljAngle = LJ_ANGLE_MAX
    ljSetDir = 1
    ljSetting = true
    ljSetAt = gameMillis() + 3500
    player = sprites.create(catImage(true, 0), SpriteKind.Runner)
    player.setPosition(20, 92)

    addCenter("LONG JUMP", 4, COL_YELLOW, image.font8)
    ljSpeedLabel = addLabel("SPEED 0%", 4, 16, COL_WHITE, image.font5)
    ljMsgLabel = addCenter("SET ANGLE - A / B", 62, COL_WHITE, image.font8)
    addCenter("45 DEG IS BEST", 26, COL_WHITE, image.font5)
    ljAngleLabel = addLabel(ljAngleText(), 4, 108, COL_GREEN, image.font5)
    ljWindLabel = addLabel(ljWindText(), 104, 16, COL_LIGHTBLUE, image.font5)
    ljBestLabel = addLabel(ljBestText(), 4, 34, COL_TAN, image.font5)
    startLimit(25)
}

function ljAngleText(): string {
    return "ANGLE " + Math.round(ljAngle) + " DEG"
}

function ljWindText(): string {
    if (ljWind < 0) return "WIND <<<"
    if (ljWind > 0) return "WIND >>>"
    return "WIND CALM"
}

function ljBestText(): string {
    if (ljBest > 0) return "BEST " + fmtTenths(ljBest) + "M"
    return "BEST --"
}

function updateLongJump(now: number, pressA: boolean, pressB: boolean, pressUp: boolean, dt: number) {
    if (ljDone) {
        if (now >= ljDoneAt) {
            let sc = 0
            let detail = "FOUL - NO DISTANCE"
            if (!ljFoul) {
                sc = ljScore(ljDist) + ljBonus
                if (sc > 100) sc = 100
                if (sc < 0) sc = 0
                detail = "JUMP " + fmtTenths(ljDist) + "M"
                if (ljBonus > 0) detail += " +" + ljBonus
                else if (ljBonus < 0) detail += " " + ljBonus
            }
            showResult(2, sc, detail)
        }
        return
    }

    if (limitHit(now)) {
        ljDone = true
        ljFoul = true
        ljDist = 0
        showResult(2, 0, "NO JUMP", "TIME OUT")
        return
    }

    if (ljSetting) {
        // Pick the takeoff angle. The marker sweeps up and down until A or B.
        if (now >= ljSetAt || pressA || pressB) {
            ljSetting = false
            ljLastAngle = Math.round(ljAngle)
            setCenterText(ljMsgLabel, "RUN UP!")
            ljAngleLabel.text = ljAngleText()
            music.playTone(880, 60)
            return
        }
        ljAngle += ljSetDir * LJ_ANGLE_SWEEP * dt
        if (ljAngle >= LJ_ANGLE_MAX) {
            ljAngle = LJ_ANGLE_MAX
            ljSetDir = -1
        }
        if (ljAngle <= LJ_ANGLE_MIN) {
            ljAngle = LJ_ANGLE_MIN
            ljSetDir = 1
        }
        ljAngleLabel.text = ljAngleText()
        return
    }

    if (ljAir) {
        // No input in the air. The takeoff speed and angle set the flight.
        ljVy += 620 * dt
        player.y += ljVy * dt
        player.x += ljVx * dt
        if (player.y >= 92 && ljVy > 0) {
            player.y = 92
            ljAir = false
            ljDone = true
            ljDoneAt = now + 900
            ljDist = Math.max(0, Math.min(9.9, (player.x - LJ_FOUL_X) / LJ_PX_PER_M))
            ljMsgLabel.text = "JUMP " + fmtTenths(ljDist) + "M"
            ljSpeedLabel.text = ""
            if (ljDist > ljBest) {
                ljBest = ljDist
                ljBestAngle = Math.round(ljAngle)
                saveLJBest()
                ljBestLabel.text = ljBestText()
            }
            music.playTone(500, 100)
        }
        return
    }

    if (pressA) {
        ljSpeed += ljTap === "A" ? 1.4 : 2.6
        ljTap = "A"
        music.playTone(880, 15)
    }
    if (pressB) {
        ljSpeed += ljTap === "B" ? 1.4 : 2.6
        ljTap = "B"
        music.playTone(990, 15)
    }
    if (ljSpeed > LJ_MAX_SPEED) ljSpeed = LJ_MAX_SPEED
    ljSpeed -= ljSpeed * 0.9 * dt
    if (ljSpeed < 0) ljSpeed = 0

    // Judge the takeoff on the position the player sees, before the move.
    if (pressUp) {
        if (player.x > LJ_FOUL_X) {
            // jumped after the board: foul
            ljFoul = true
            ljDone = true
            ljDoneAt = now + 900
            ljDist = 0
            ljMsgLabel.text = "FOUL! PAST BOARD"
            ljSpeedLabel.text = ""
            music.playTone(150, 150)
        } else {
            const rad = ljAngle * Math.PI / 180
            ljAir = true
            ljVx = ljSpeed * 2.5 * Math.cos(rad) * LJ_SQRT2 + ljWind
            ljVy = -LJ_V45 * Math.sin(rad) * LJ_SQRT2
            // Jump as close to the board as you can: +5, +3 or -3 points.
            const gap = LJ_FOUL_X - player.x
            if (gap <= 5) {
                ljBonus = 5
                setCenterText(ljMsgLabel, "PERFECT TAKEOFF!")
                music.playTone(980, 90)
            } else if (gap <= 16) {
                ljBonus = 3
                setCenterText(ljMsgLabel, "GOOD TAKEOFF!")
                music.playTone(720, 60)
            } else {
                ljBonus = -3
                setCenterText(ljMsgLabel, "EARLY TAKEOFF")
                music.playTone(600, 60)
            }
        }
    } else if (player.x > LJ_END_X) {
        // ran past the board without a jump
        ljDone = true
        ljDoneAt = now + 900
        ljFoul = true
        ljDist = 0
        ljMsgLabel.text = "NO JUMP"
        ljSpeedLabel.text = ""
        music.playTone(150, 150)
    } else {
        player.x += ljSpeed * 2.5 * dt
        ljSpeedLabel.text = "SPEED " + Math.round(ljSpeed * 5) + "%"
    }
}

// ---------------------------------------------------------------- weightlifting

function beginWeightlifting() {
    phase = "weightlifting"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    wlCharge = 0
    wlBest = 0
    wlHold = 0
    wlEndAt = gameMillis() + 6000
    wlDone = false
    wlDoneAt = 0
    player = sprites.create(catImage(true, 0), SpriteKind.Runner)
    player.setPosition(80, 96)

    addCenter("WEIGHTLIFTING", 4, COL_YELLOW, image.font8)
    wlLiftLabel = addLabel("LIFT 0%", 4, 16, COL_WHITE, image.font5)
    wlTimeLabel = addLabel("TIME 6", 118, 16, COL_WHITE, image.font5)
    wlMsgLabel = addCenter("TAP FAST!", 30, COL_LIGHTBLUE, image.font5)
}

function updateWeightlifting(now: number, pressA: boolean, pressB: boolean, dt: number) {
    if (wlDone) {
        if (now >= wlDoneAt) {
            const hold = Math.min(3.0, wlHold)
            let sc = Math.round(wlBest * 50 + (hold / 3.0) * 50)
            if (sc > 100) sc = 100
            showResult(3, sc, "LIFT " + Math.round(wlBest * 100) + "% HOLD " + fmtTenths(Math.min(wlHold, 6)) + "S")
        }
        return
    }

    if (pressA || pressB) {
        wlCharge += 0.085
        if (wlCharge > 1) wlCharge = 1
        if (wlCharge > wlBest) wlBest = wlCharge
        music.playTone(pressA ? 700 : 780, 12)
    }
    wlCharge -= 0.28 * dt
    if (wlCharge < 0) wlCharge = 0
    if (wlCharge >= 0.75) wlHold += dt
    if (wlHold > 6) wlHold = 6

    const left = Math.max(0, (wlEndAt - now) / 1000)
    wlLiftLabel.text = "LIFT " + Math.round(wlCharge * 100) + "%"
    wlTimeLabel.text = "TIME " + Math.ceil(left)
    wlMsgLabel.text = wlCharge >= 0.75 ? "HOLD " + fmtTenths(Math.min(wlHold, 3.0)) + "S" : "TAP FAST!"

    if (now >= wlEndAt) {
        wlDone = true
        wlDoneAt = now + 900
        wlCharge = 0
        wlMsgLabel.text = "LIFT " + Math.round(wlBest * 100) + "%"
        wlTimeLabel.text = "TIME 0"
        music.playTone(880, 120)
    }
}

// ---------------------------------------------------------------- archery

function beginArchery() {
    phase = "archery"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    archeryStart = gameMillis()
    arrowIndex = 0
    arrowPoints = 0
    arrowHits = []
    archeryArrowFlying = false
    archeryCharging = false
    archeryPower = 0
    arrowWaitUntil = gameMillis() + 500
    arrowHitY = 60
    archeryDone = false
    archeryDoneAt = 0
    targetY = 60
    archeryBowY = 60
    addCenter("ARCHERY", 4, COL_YELLOW, image.font8)
    arrowCountLabel = addLabel("ARROW 1 / 5", 4, 16, COL_WHITE, image.font5)
    arrowScoreLabel = addLabel("PT 0", 124, 16, COL_WHITE, image.font5)
    hitLabel = addCenter("", 86, COL_YELLOW, image.font8)
    addCenter("MATCH YELLOW TO PURPLE", 26, COL_LIGHTBLUE, image.font5)
    startLimit(30)
}

function updateArchery(now: number, pressA: boolean, pressB: boolean, dt: number) {
    if (archeryDone) {
        if (now >= archeryDoneAt) {
            showResult(4, arrowPoints, "HIT POINTS " + arrowPoints, "HITS " + joinNums(arrowHits))
        }
        return
    }

    if (limitHit(now)) {
        showResult(4, arrowPoints, "HIT POINTS " + arrowPoints, "TIME OUT")
        return
    }

    const t = (now - archeryStart) / 1000
    const spd = 1.6 + arrowIndex * 0.22
    targetY = 60 + 24 * Math.sin(t * spd)

    // bow aim: the player moves it freely with UP and DOWN
    const heldUp = controller.up.isPressed()
    const heldDown = controller.down.isPressed()
    if (heldUp && !heldDown) archeryBowY -= 90 * dt
    if (heldDown && !heldUp) archeryBowY += 90 * dt
    if (archeryBowY < 20) archeryBowY = 20
    if (archeryBowY > 100) archeryBowY = 100

    if (archeryArrowFlying) {
        archeryArrowX += archeryArrowVx * dt
        archeryArrowY += archeryArrowVy * dt
        archeryArrowVy += 350 * dt
        if (archeryArrowX >= 132) {
            const d = Math.abs(archeryArrowY - targetY)
            let pts = 0
            // score bands follow the drawn rings: red 5, blue 9, teal 13, white 17
            if (d <= 5) pts = 20
            else if (d <= 9) pts = 16
            else if (d <= 13) pts = 12
            else if (d <= 17) pts = 8
            arrowPoints += pts
            arrowHits.push(pts)
            arrowHitY = targetY
            archeryArrowFlying = false
            arrowIndex += 1
            arrowWaitUntil = now + 900
            hitLabel.text = pts > 0 ? "+" + pts : "MISS"
            if (arrowIndex >= 5) {
                archeryDone = true
                archeryDoneAt = now + 900
                arrowCountLabel.text = "ARROW 5 / 5"
            } else {
                arrowCountLabel.text = "ARROW " + (arrowIndex + 1) + " / 5"
            }
            arrowScoreLabel.text = "PT " + arrowPoints
            music.playTone(pts > 0 ? 700 : 150, 70)
        }
    } else {
        const heldA = controller.A.isPressed()
        if (heldA && now > arrowWaitUntil && !archeryCharging) {
            archeryCharging = true
            archeryPower = 0
        }
        if (archeryCharging) {
            archeryPower += dt * 0.9
            if (archeryPower >= 1) {
                archeryPower = 1
                archeryArrowFlying = true
                archeryArrowX = 30
                archeryArrowY = archeryBowY
                archeryArrowVx = 180 + archeryPower * 100
                archeryArrowVy = -(60 + archeryPower * 45)
                archeryCharging = false
                archeryPower = 0
                hitLabel.text = ""
                music.playTone(900, 20)
            }
        }
        if (!heldA && archeryCharging) {
            archeryArrowFlying = true
            archeryArrowX = 30
            archeryArrowY = archeryBowY
            archeryArrowVx = 180 + archeryPower * 100
            archeryArrowVy = -(60 + archeryPower * 45)
            archeryCharging = false
            archeryPower = 0
            hitLabel.text = ""
            music.playTone(900, 20)
        }
    }

    arrowScoreLabel.text = "PT " + arrowPoints
}

// ---------------------------------------------------------------- shooting

function shNextShot(now: number) {
    shShot += 1
    if (shShot >= 5) {
        shDone = true
        shDoneAt = now + 900
        shShotLabel.text = "SHOT 5 / 5"
    } else {
        shShotLabel.text = "SHOT " + (shShot + 1) + " / 5"
        shTargetX = randint(48, 132)
        shWaitUntil = now + 700
        shTargetAt = now + 2300
    }
}

function beginShooting() {
    phase = "shooting"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    shX = 80
    shShot = 0
    shPoints = 0
    shHits = []
    shDone = false
    shDoneAt = 0
    shWaitUntil = gameMillis() + 600
    shTargetAt = gameMillis() + 2200
    shTargetX = randint(48, 132)

    addCenter("SHOOTING", 4, COL_YELLOW, image.font8)
    shShotLabel = addLabel("SHOT 1 / 5", 4, 16, COL_WHITE, image.font5)
    shPointLabel = addLabel("PT 0", 124, 16, COL_WHITE, image.font5)
    shHitLabel = addCenter("", 86, COL_YELLOW, image.font8)
    addCenter("A / B AIM, UP FIRE", 26, COL_WHITE, image.font5)
}

function updateShooting(now: number, pressUp: boolean, dt: number) {
    if (shDone) {
        if (now >= shDoneAt) {
            showResult(5, shPoints, "HIT POINTS " + shPoints, "HITS " + joinNums(shHits))
        }
        return
    }

    if (controller.A.isPressed()) shX += 115 * dt
    if (controller.B.isPressed()) shX -= 115 * dt
    if (shX < 30) shX = 30
    if (shX > 130) shX = 130

    if (pressUp && now > shWaitUntil) {
        const d = Math.abs(shX - shTargetX)
        let pts = 0
        if (d <= 2) pts = 20
        else if (d <= 6) pts = 16
        else if (d <= 10) pts = 12
        else if (d <= 14) pts = 8
        else if (d <= 18) pts = 4
        shPoints += pts
        shHits.push(pts)
        shHitLabel.text = pts > 0 ? "+" + pts : "MISS"
        music.playTone(pts > 0 ? 760 : 150, 70)
        shNextShot(now)
    } else if (now > shTargetAt) {
        shHits.push(0)
        shHitLabel.text = "TIME OUT"
        music.playTone(150, 90)
        shNextShot(now)
    }

    shPointLabel.text = "PT " + shPoints
}

// ---------------------------------------------------------------- basketball

function bbNextShot(now: number) {
    bbShot += 1
    if (bbShot >= 5) {
        bbDone = true
        bbDoneAt = now + 900
        bbShotLabel.text = "SHOT 5 / 5"
    } else {
        bbShotLabel.text = "SHOT " + (bbShot + 1) + " / 5"
        bbWaitUntil = now + 800
    }
}

function beginBasketball() {
    phase = "basketball"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    bbShot = 0
    bbPoints = 0
    bbShotPts = 0
    bbHits = []
    bbFlying = false
    bbBallX = 60
    bbBallY = 80
    bbJumping = false
    bbPlayerY = 92
    bbVy = 0
    bbPeakTime = 0
    bbShotMade = false
    bbJumpStart = 0
    bbWaitUntil = gameMillis() + 600
    bbDone = false
    bbDoneAt = 0

    addCenter("BASKETBALL", 4, COL_YELLOW, image.font8)
    bbShotLabel = addLabel("SHOT 1 / 5", 4, 16, COL_WHITE, image.font5)
    bbPointLabel = addLabel("PT 0", 124, 16, COL_WHITE, image.font5)
    bbHitLabel = addCenter("", 62, COL_YELLOW, image.font8)
    bbCueLabel = addCenter("", 46, COL_RED, image.font8)
    addCenter("A JUMP, UP AT PEAK", 26, COL_WHITE, image.font5)
    startLimit(30)
}

function updateBasketball(now: number, pressA: boolean, pressUp: boolean, dt: number) {
    if (bbDone) {
        if (now >= bbDoneAt) {
            showResult(6, bbPoints, "HIT POINTS " + bbPoints, "HITS " + joinNums(bbHits))
        }
        return
    }

    if (limitHit(now)) {
        showResult(6, bbPoints, "HIT POINTS " + bbPoints, "TIME OUT")
        return
    }

    if (bbFlying) {
        const p = Math.min(1, (now - bbFlyAt) / 400)
        bbBallX = 60 + 44 * p
        bbBallY = 80 - 60 * p + 24 * p * p
        if (p >= 1) {
            bbFlying = false
            bbHits.push(bbShotPts)
            bbPoints += bbShotPts
            bbHitLabel.text = bbShotPts > 0 ? "+" + bbShotPts : "MISS"
            bbBallX = 60
            bbBallY = 80
            bbJumping = false
            bbPlayerY = 92
            bbVy = 0
            bbCueLabel.text = ""
            music.playTone(bbShotPts > 0 ? 820 : 150, 80)
            bbNextShot(now)
        }
        bbPointLabel.text = "PT " + bbPoints
        return
    }

    if (now < bbWaitUntil) {
        bbPointLabel.text = "PT " + bbPoints
        return
    }

    // jump
    if (!bbJumping && pressA) {
        bbJumping = true
        bbPlayerY = 92
        bbVy = -220
        bbPeakTime = 0
        bbShotMade = false
        bbJumpStart = now
        bbHitLabel.text = ""
        music.playTone(400, 30)
    }

    if (bbJumping) {
        bbPlayerY += bbVy * dt
        bbVy += 500 * dt
        if (bbPeakTime === 0 && bbVy >= 0) bbPeakTime = now
        if (!bbShotMade) {
            if (Math.abs(bbVy) < 60) bbCueLabel.text = "SHOOT!"
            else bbCueLabel.text = ""
        } else {
            bbCueLabel.text = ""
        }

        if (!bbShotMade && pressUp) {
            bbShotMade = true
            const diff = Math.abs(now - bbPeakTime)
            let pts = 0
            if (diff <= 150) pts = 20
            else if (diff <= 300) pts = 16
            else if (diff <= 500) pts = 12
            else if (diff <= 700) pts = 8
            else if (diff <= 900) pts = 4
            bbShotPts = pts
            bbFlying = true
            bbFlyAt = now
            bbHitLabel.text = ""
            music.playTone(500, 40)
        }

        if (bbPlayerY >= 92 && bbVy > 0 && !bbShotMade) {
            // landed without shooting
            bbShotPts = 0
            bbFlying = true
            bbFlyAt = now
            bbHitLabel.text = "MISS"
            bbShotMade = true
            music.playTone(150, 80)
        }
    }

    if (!bbFlying) {
        bbBallX = 60
        if (bbJumping) bbBallY = bbPlayerY - 14
        else bbBallY = 80
    }
    bbPointLabel.text = "PT " + bbPoints
}

// ---------------------------------------------------------------- high jump

const HJ_BARS = [58, 46, 38]
let hjTap = ""

function hjScore(clears: number): number {
    return clears * 30 + (clears === 3 ? 10 : 0)
}

function hjSetup() {
    hjSpeed = 0
    hjAir = false
    hjVy = 0
    hjPassed = false
    hjJudged = false
    hjPeakY = 92
    hjOver = false
    hjTap = ""
    hjBarY = HJ_BARS[hjAttempt]
    if (player) player.destroy()
    player = sprites.create(catImage(true, 0), SpriteKind.Runner)
    player.setPosition(20, 92)
    hjMsgLabel.text = "RUN UP!"
    hjTryLabel.text = "TRY " + (hjAttempt + 1) + " / 3"
}

function beginHighJump() {
    phase = "highjump"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    hjAttempt = 0
    hjClears = 0
    hjDone = false
    hjDoneAt = 0
    hjOverAt = 0

    addCenter("HIGH JUMP", 4, COL_YELLOW, image.font8)
    hjTryLabel = addLabel("TRY 1 / 3", 4, 16, COL_WHITE, image.font5)
    hjClearLabel = addLabel("CLEAR 0", 112, 16, COL_WHITE, image.font5)
    hjMsgLabel = addCenter("RUN UP!", 26, COL_LIGHTBLUE, image.font5)
    hjSetup()
    startLimit(35)
}

function updateHighJump(now: number, pressA: boolean, pressB: boolean, pressUp: boolean, dt: number) {
    if (hjDone) {
        if (now >= hjDoneAt) {
            showResult(7, hjScore(hjClears), "CLEARED " + hjClears + " / 3")
        }
        return
    }

    if (limitHit(now)) {
        showResult(7, hjScore(hjClears), "CLEARED " + hjClears + " / 3", "TIME OUT")
        return
    }

    if (hjOver) {
        if (now >= hjOverAt) {
            hjAttempt += 1
            if (hjAttempt >= 3) {
                hjDone = true
                hjDoneAt = now + 900
            } else {
                hjSetup()
            }
        }
        return
    }

    if (pressA) {
        hjSpeed += hjTap === "A" ? 1.4 : 2.6
        hjTap = "A"
        music.playTone(880, 15)
    }
    if (pressB) {
        hjSpeed += hjTap === "B" ? 1.4 : 2.6
        hjTap = "B"
        music.playTone(990, 15)
    }
    if (hjSpeed > 20) hjSpeed = 20
    hjSpeed -= hjSpeed * 0.9 * dt
    if (hjSpeed < 0) hjSpeed = 0

    if (!hjAir) {
        player.x += hjSpeed * 2.5 * dt
        if (pressUp) {
            hjAir = true
            hjVy = -(125 + hjSpeed * 7.5)
            hjPeakY = player.y
            hjJudged = player.x >= 112
            if (hjJudged) {
                hjPassed = false
                hjMsgLabel.text = "TOO LATE"
            } else {
                hjMsgLabel.text = ""
            }
            music.playTone(720, 60)
        } else if (player.x > 148) {
            hjOver = true
            hjOverAt = now + 900
            hjMsgLabel.text = "NO JUMP"
            music.playTone(150, 150)
        }
    } else {
        hjVy += 620 * dt
        player.y += hjVy * dt
        player.x += hjSpeed * 2.5 * dt
        if (player.y < hjPeakY) hjPeakY = player.y
        if (!hjJudged && player.x >= 118) {
            // judge the bar when the jumper crosses it
            hjJudged = true
            hjPassed = player.y - 4 <= hjBarY
        }
        if (player.y >= 92 && hjVy > 0) {
            player.y = 92
            hjAir = false
            hjOver = true
            hjOverAt = now + 1000
            if (!hjJudged) {
                hjPassed = false
                hjMsgLabel.text = "TOO EARLY"
            } else if (hjPassed) {
                hjMsgLabel.text = "CLEAR!"
                hjClears += 1
                hjClearLabel.text = "CLEAR " + hjClears
            } else {
                hjMsgLabel.text = "MISS"
            }
            music.playTone(hjPassed ? 880 : 160, 120)
        }
    }
}

// ---------------------------------------------------------------- swimming

function swimScore(t: number): number {
    if (t <= 8.5) return 100
    if (t <= 10) return 90
    if (t <= 12) return 80
    if (t <= 14) return 65
    if (t <= 16.5) return 50
    return 35
}

function beginSwimming() {
    phase = "swimming"
    clearAll()
    scene.setBackgroundColor(COL_NAVY)
    swStart = gameMillis() + 900
    swSpeed = 0
    swDist = 0
    swTime = 0
    swStamina = 1
    swFatigue = 0
    swTurning = false
    swTurnAt = 0
    swTurnDone = false
    swRivalDist = 0
    swStroke = 0
    swLastTap = 0
    swSplashT = 0
    swTurnProgress = 0
    swTurnResolved = false
    swDone = false
    swDoneAt = 0
    player = sprites.create(swimImage(0), SpriteKind.Runner)
    player.setPosition(20, 60)

    addCenter("SWIMMING", 4, COL_WHITE, image.font8)
    swTimeLabel = addLabel("TIME 0.0", 4, 16, COL_WHITE, image.font5)
    swDistLabel = addLabel("DIST 0M", 108, 16, COL_WHITE, image.font5)
    swMsgLabel = addCenter("TAP IN RHYTHM!", 30, COL_LIGHTBLUE, image.font5)
    startLimit(25)
}

function updateSwimming(now: number, pressUp: boolean, pressDown: boolean, dt: number) {
    if (swDone) {
        if (now >= swDoneAt) {
            let sc = swimScore(swTime)
            if (swDist >= 50 && swRivalDist < 50) sc = Math.min(100, sc + 5)
            showResult(8, sc, "TIME " + fmtTenths(swTime) + "S")
        }
        return
    }

    if (limitHit(now)) {
        showResult(8, swimScore(swTime), "TIME " + fmtTenths(swTime) + "S", "NO FINISH")
        return
    }

    if (now < swStart) {
        swMsgLabel.text = "READY..."
        return
    }

    swTime = (now - swStart) / 1000

    // stamina recovers, fatigue builds slowly
    swStamina += 0.10 * dt
    if (swStamina > 1) swStamina = 1
    swFatigue += 0.015 * dt
    if (swFatigue > 1) swFatigue = 1

    // turn at 25m
    if (!swTurnDone && swDist >= 25 && !swTurning) {
        swTurning = true
        swTurnAt = now
        swTurnProgress = 0
        swTurnResolved = false
    }

    if (swTurning) {
        swTurnProgress = Math.min(1, (now - swTurnAt) / 900)
        swMsgLabel.text = "PRESS DOWN AT CENTER!"
        if (pressDown && !swTurnResolved) {
            swTurnResolved = true
            const center = swTurnProgress >= 0.35 && swTurnProgress <= 0.65
            if (center) {
                swTime -= 1.0
                if (swTime < 0) swTime = 0
                swSpeed = Math.min(44, swSpeed + 16)
                swMsgLabel.text = "GREAT TURN!"
                music.playTone(900, 60)
            } else {
                swTime += 0.5
                swMsgLabel.text = "SLOW TURN"
                music.playTone(150, 80)
            }
            swTurning = false
            swTurnDone = true
        } else if (now - swTurnAt > 900 && !swTurnResolved) {
            swTurnResolved = true
            swTime += 0.5
            swMsgLabel.text = "SLOW TURN"
            music.playTone(150, 80)
            swTurning = false
            swTurnDone = true
        }
        // no progress during turn
    } else {
        if (pressUp) {
            const interval = swLastTap > 0 ? now - swLastTap : 999
            swLastTap = now
            let gain = 7
            let msg = ""
            if (interval < 160) {
                gain = 3
                swFatigue = Math.min(1, swFatigue + 0.06)
                msg = "TOO FAST"
            } else if (interval <= 340) {
                gain = 13
                swStamina = Math.min(1, swStamina + 0.04)
                msg = "GREAT!"
                music.playTone(700, 12)
            } else {
                gain = 7
                msg = ""
            }
            const cost = 0.08
            if (swStamina >= cost) {
                swStamina -= cost
                swSpeed += gain
            } else {
                swSpeed += 3
                swFatigue = Math.min(1, swFatigue + 0.04)
            }
            if (swSpeed > 44) swSpeed = 44
            swStroke = 1 - swStroke
            swSplashT = now
            player.setImage(swimImage(swStroke))
            swMsgLabel.text = msg
            if (msg !== "GREAT!" && msg !== "TOO FAST") music.playTone(560, 8)
        }
        // fatigue slows you down
        const drag = 2.4 + swFatigue * 2.2
        swSpeed -= swSpeed * drag * dt
        if (swSpeed < 0) swSpeed = 0
        // Slow tapping keeps a small speed, so the race still moves on.
        if (swSpeed < 9 && swLastTap > 0 && now - swLastTap < 1200) swSpeed = 9

        swDist += swSpeed * 0.34 * dt
        if (swDist > 0 && !swTurning) {
            if (swFatigue > 0.7) swMsgLabel.text = "TIRED!"
            else if (swStamina < 0.25 && swMsgLabel.text === "") swMsgLabel.text = "LOW STAMINA"
        }
    }

    swRivalDist = Math.min(50, (now - swStart) * 5.5)

    if (swDist >= 50) {
        swDist = 50
        swDone = true
        swDoneAt = now + 900
        if (swRivalDist < 50) swMsgLabel.text = "WIN!"
        else swMsgLabel.text = "FINISH!"
        music.playTone(880, 120)
    }

    player.x = Math.round(20 + swDist * 2.5)
    swTimeLabel.text = "TIME " + fmtTenths(swTime)
    swDistLabel.text = "DIST " + Math.floor(swDist) + "M"
}

// ---------------------------------------------------------------- gymnastics

function beginGymnastics() {
    phase = "balance"
    clearAll()
    scene.setBackgroundColor(COL_NAVY)
    balStart = gameMillis() + 1200
    balVal = 0
    balIn = 0
    balTime = 0
    balDone = false
    balDoneAt = 0
    player = sprites.create(catImage(true, 0), SpriteKind.Runner)
    player.setPosition(80, 84)

    addCenter("GYMNASTICS", 4, COL_WHITE, image.font8)
    balTimeLabel = addLabel("TIME 8", 4, 16, COL_WHITE, image.font5)
    balZoneLabel = addLabel("STEADY 0%", 92, 16, COL_WHITE, image.font5)
    balMsgLabel = addCenter("READY...", 30, COL_LIGHTBLUE, image.font5)
}

function updateGymnastics(now: number, dt: number) {
    if (balDone) {
        if (now >= balDoneAt) {
            const pct = Math.round(balIn / 8 * 100)
            showResult(9, pct, "STEADY " + pct + "%")
        }
        return
    }

    if (now < balStart) return

    balTime = (now - balStart) / 1000

    const sway = Math.sin(balTime * 2.2) * 30 + Math.sin(balTime * 4.6) * 12
    balVal += sway * dt
    if (controller.A.isPressed()) balVal += 220 * dt
    if (controller.B.isPressed()) balVal -= 220 * dt
    if (balVal < -80) balVal = -80
    if (balVal > 80) balVal = 80

    if (Math.abs(balVal) < 30) {
        balIn += dt
        balMsgLabel.text = "STEADY"
    } else if (Math.abs(balVal) > 60) {
        balMsgLabel.text = "WOBBLE!"
    } else {
        balMsgLabel.text = ""
    }

    player.x = Math.round(80 + balVal * 0.5)
    balTimeLabel.text = "TIME " + Math.ceil(Math.max(0, 8 - balTime))
    balZoneLabel.text = "STEADY " + Math.round(balIn / 8 * 100) + "%"

    if (balTime >= 8) {
        balDone = true
        balDoneAt = now + 900
        balVal = 0
        balMsgLabel.text = "DONE!"
        music.playTone(880, 120)
    }
}

// ---------------------------------------------------------------- fencing

function beginFencing() {
    phase = "fencing"
    clearAll()
    scene.setBackgroundColor(COL_NAVY)
    feStart = gameMillis() + 800
    feRound = 0
    fePoints = 0
    feHits = []
    feRoundPoints = 0
    feDone = false
    feDoneAt = 0
    feNextAt = feStart
    feRoundActive = false
    feMode = 0
    feBlocked = false
    feResolved = false
    feCounterUntil = 0
    feEndAt = 0
    feStateStart = 0
    addCenter("FENCING", 2, COL_YELLOW, image.font8)
    feRoundLabel = addLabel("ROUND 1 / 5", 4, 13, COL_WHITE, image.font5)
    fePointLabel = addLabel("PT 0", 124, 13, COL_WHITE, image.font5)
    feActionLabel = addCenter("READY", 26, COL_YELLOW, image.font8)
    feHintLabel = addCenter("", 38, COL_WHITE, image.font5)
    feMsgLabel = addCenter("", 47, COL_LIGHTBLUE, image.font5)
}

function updateFencing(now: number, pressA: boolean, pressB: boolean, dt: number) {
    if (feDone) {
        if (now >= feDoneAt) showResult(10, fePoints, "HIT POINTS " + fePoints, "RND " + joinNums(feHits))
        return
    }
    if (!feRoundActive && feRound === 0 && now < feStart) {
        setCenterText(feActionLabel, "READY")
        setCenterText(feHintLabel, "")
        setCenterText(feMsgLabel, "")
        return
    }

    if (!feRoundActive && feRound < 5 && now >= feNextAt) {
        feRoundActive = true
        feResolved = false
        feBlocked = false
        feCounterUntil = 0
        feEndAt = 0
        feRoundPoints = 0
        feMode = Math.random() < 0.5 ? 0 : 1
        feStateStart = now
        feRoundLabel.text = "ROUND " + (feRound + 1) + " / 5"
        setCenterText(feMsgLabel, "")
        music.playTone(440, 30)
    }

    if (!feRoundActive) return

    const elapsed = now - feStateStart
    if (!feResolved) {
        if (feMode === 0) {
            // opponent attacks: one key, A, blocks it
            setCenterText(feActionLabel, "BLOCK")
            setCenterText(feHintLabel, "PRESS A")
            feActionLabel.color = COL_RED
            setCenterText(feMsgLabel, "HE ATTACKS")
            if (pressA) {
                feResolved = true
                feBlocked = true
                feCounterUntil = now + 1200
                fePoints += 5
                feRoundPoints += 5
                setCenterText(feMsgLabel, "BLOCK +5")
                music.playTone(700, 40)
            } else if (pressB) {
                feResolved = true
                feBlocked = false
                feEndAt = now + 800
                setCenterText(feMsgLabel, "WRONG KEY")
                music.playTone(150, 80)
            } else if (elapsed >= 1600) {
                feResolved = true
                feBlocked = false
                feEndAt = now + 800
                setCenterText(feMsgLabel, "HIT TAKEN")
                music.playTone(120, 100)
            }
        } else {
            // opponent is open: one key, B, strikes
            setCenterText(feActionLabel, "STRIKE")
            setCenterText(feHintLabel, "PRESS B")
            feActionLabel.color = COL_GREEN
            setCenterText(feMsgLabel, "HE IS OPEN")
            if (pressB) {
                feResolved = true
                fePoints += 20
                feRoundPoints += 20
                feEndAt = now + 800
                setCenterText(feMsgLabel, "HIT +20")
                music.playTone(880, 60)
            } else if (pressA) {
                feResolved = true
                feEndAt = now + 800
                setCenterText(feMsgLabel, "WRONG KEY")
                music.playTone(150, 80)
            } else if (elapsed >= 1600) {
                feResolved = true
                feEndAt = now + 800
                setCenterText(feMsgLabel, "MISSED")
                music.playTone(150, 80)
            }
        }
    } else if (feBlocked && feCounterUntil > 0) {
        // after a block: one key, B, scores the counter
        setCenterText(feActionLabel, "COUNTER")
        setCenterText(feHintLabel, "PRESS B")
        feActionLabel.color = COL_YELLOW
        if (pressB) {
            feCounterUntil = 0
            fePoints += 15
            feRoundPoints += 15
            feEndAt = now + 700
            setCenterText(feMsgLabel, "COUNTER +15")
            music.playTone(880, 60)
        } else if (now >= feCounterUntil) {
            feCounterUntil = 0
            feEndAt = now + 600
            setCenterText(feMsgLabel, "NO COUNTER")
        }
    }

    fePointLabel.text = "PT " + fePoints

    if (feEndAt > 0 && now >= feEndAt) {
        feHits.push(feRoundPoints)
        feRound += 1
        feRoundActive = false
        setCenterText(feActionLabel, "")
        setCenterText(feHintLabel, "")
        if (feRound >= 5) {
            feDone = true
            feDoneAt = now + 900
            setCenterText(feMsgLabel, "DONE!")
            music.playTone(880, 120)
        } else {
            feNextAt = now + 700
            setCenterText(feMsgLabel, "ROUND OVER")
        }
    }
}

// ---------------------------------------------------------------- boxing

function beginBoxing() {
    phase = "boxing"
    clearAll()
    scene.setBackgroundColor(COL_NAVY)
    bxStart = gameMillis() + 800
    bxPunches = 0
    bxPoints = 0
    bxClean = 0
    bxDone = false
    bxDoneAt = 0
    bxNextAt = bxStart
    bxResolved = true
    bxMode = 0
    bxButton = 0
    bxActionStart = bxStart
    addCenter("BOXING", 2, COL_YELLOW, image.font8)
    bxRoundLabel = addLabel("R 0 / 10", 4, 13, COL_WHITE, image.font5)
    bxPointLabel = addLabel("PT 0", 126, 13, COL_WHITE, image.font5)
    bxActionLabel = addCenter("READY", 26, COL_YELLOW, image.font8)
    bxHintLabel = addCenter("", 38, COL_WHITE, image.font5)
    bxMsgLabel = addCenter("", 47, COL_LIGHTBLUE, image.font5)
}

function updateBoxing(now: number, pressA: boolean, pressB: boolean, dt: number) {
    if (bxDone) {
        if (now >= bxDoneAt) showResult(11, bxPoints, "HIT POINTS " + bxPoints, "CLEAN " + bxClean + " / 10")
        return
    }
    if (now < bxStart) {
        setCenterText(bxActionLabel, "READY")
        setCenterText(bxHintLabel, "")
        setCenterText(bxMsgLabel, "")
        return
    }

    // start the next action
    if (bxResolved && bxPunches < 10 && now >= bxNextAt) {
        bxPunches += 1
        bxResolved = false
        bxMode = Math.random() < 0.5 ? 0 : 1
        bxButton = Math.random() < 0.5 ? 0 : 1
        bxActionStart = now
        bxRoundLabel.text = "R " + bxPunches + " / 10"
        music.playTone(440, 30)
    }

    if (!bxResolved) {
        const key = bxButton === 0 ? "PRESS A" : "PRESS B"
        if (bxMode === 0) {
            // a punch comes in: block with the shown key
            setCenterText(bxActionLabel, "BLOCK")
            setCenterText(bxHintLabel, key)
            bxActionLabel.color = COL_RED
            if (!pressA && !pressB) setCenterText(bxMsgLabel, "PUNCH INCOMING")
        } else {
            // he is open: punch with the shown key
            setCenterText(bxActionLabel, "PUNCH")
            setCenterText(bxHintLabel, key)
            bxActionLabel.color = COL_GREEN
            if (!pressA && !pressB) setCenterText(bxMsgLabel, "HE IS OPEN")
        }

        if (pressA || pressB) {
            bxResolved = true
            const correct = (pressA && bxButton === 0) || (pressB && bxButton === 1)
            if (correct) {
                bxPoints += 10
                bxClean += 1
                setCenterText(bxMsgLabel, bxMode === 0 ? "BLOCK OK +10" : "HIT +10")
                music.playTone(880, 60)
            } else {
                setCenterText(bxMsgLabel, "WRONG KEY")
                music.playTone(150, 80)
            }
            setCenterText(bxHintLabel, "")
            bxNextAt = now + 600
        } else if (now - bxActionStart >= 1400) {
            bxResolved = true
            setCenterText(bxHintLabel, "")
            setCenterText(bxMsgLabel, "TOO SLOW")
            music.playTone(150, 80)
            bxNextAt = now + 500
        }
    }

    if (bxResolved && bxPunches >= 10) {
        bxDone = true
        bxDoneAt = now + 800
        setCenterText(bxActionLabel, "DONE")
    }

    bxPointLabel.text = "PT " + bxPoints
}

// ---------------------------------------------------------------- diving

function beginDiving() {
    phase = "diving"
    clearAll()
    scene.setBackgroundColor(COL_NAVY)
    dvStart = gameMillis() + 800
    dvDive = 0
    dvPoints = 0
    dvHits = []
    dvDone = false
    dvDoneAt = 0
    dvPhase = 0
    dvDiveStart = 0
    dvTuck = false
    dvSpin = 0
    dvPlayerY = 40
    dvVy = 0
    addCenter("DIVING", 4, COL_YELLOW, image.font8)
    dvDiveLabel = addLabel("DIVE 1 / 5", 4, 16, COL_WHITE, image.font5)
    dvPointLabel = addLabel("PT 0", 124, 16, COL_WHITE, image.font5)
    dvMsgLabel = addCenter("READY...", 30, COL_LIGHTBLUE, image.font5)
    dvTipLabel = addCenter("", 39, COL_WHITE, image.font5)
    startLimit(30)
}

function updateDiving(now: number, pressA: boolean, pressUp: boolean, dt: number) {
    if (dvDone) {
        if (now >= dvDoneAt) showResult(12, dvPoints, "HIT POINTS " + dvPoints, "HITS " + joinNums(dvHits))
        return
    }
    if (limitHit(now)) {
        showResult(12, dvPoints, "HIT POINTS " + dvPoints, "TIME OUT")
        return
    }

    if (now < dvStart && dvDive === 0 && dvPhase === 0) {
        dvMsgLabel.text = "READY..."
        dvTipLabel.text = ""
        return
    }

    const heldA = controller.A.isPressed()
    if (dvPhase === 0) {
        // waiting to start dive
        dvMsgLabel.text = "PRESS A TO DIVE"
        dvTipLabel.text = "A STARTS THE DIVE"
        dvPlayerY = 40
        if (pressA) {
            dvPhase = 1
            dvDiveStart = now
            dvTuck = false
            dvSpin = 0
            dvVy = 0
            dvPlayerY = 40
            dvMsgLabel.text = "HOLD A TO SPIN"
            dvTipLabel.text = "TARGET SPIN 1.0"
            music.playTone(500, 40)
        }
        dvPointLabel.text = "PT " + dvPoints
        return
    }

    if (dvPhase === 1) {
        // falling
        const t = (now - dvDiveStart) / 1000
        dvPlayerY = 40 + 70 * t
        dvTuck = heldA
        if (dvTuck) dvSpin += 2.0 * dt
        dvMsgLabel.text = dvTuck ? "SPIN " + fmtTenths(dvSpin) + " / 1.0" : "HOLD A TO SPIN"

        if (t >= 1.0) {
            // water entry
            dvPhase = 2
            const diff = Math.abs(dvSpin - 1.0)
            let pts = 0
            if (diff <= 0.2) pts = 20
            else if (diff <= 0.4) pts = 16
            else if (diff <= 0.6) pts = 12
            else if (diff <= 0.8) pts = 8
            else pts = 4
            dvPoints += pts
            dvHits.push(pts)
            dvPointLabel.text = "PT " + dvPoints
            dvMsgLabel.text = (pts > 0 ? "+" + pts : "MISS") + " (" + fmtTenths(dvSpin) + " rot)"
            music.playTone(pts > 0 ? 820 : 150, 80)
        }
    }

    if (dvPhase === 2) {
        // show result briefly then next dive
        if (now >= dvDiveStart + 1400) {
            dvDive += 1
            if (dvDive >= 5) {
                dvDone = true
                dvDoneAt = now + 700
                dvMsgLabel.text = "DONE!"
            } else {
                dvPhase = 0
                dvDiveLabel.text = "DIVE " + (dvDive + 1) + " / 5"
                dvMsgLabel.text = "PRESS A TO DIVE"
            }
        }
    }

    dvPointLabel.text = "PT " + dvPoints
}

function drawFencing(target: Image) {
    target.fillRect(0, 0, W, 120, COL_NAVY)
    // strip
    target.fillRect(0, 96, W, 24, COL_TAN)
    target.drawLine(0, 96, W - 1, 96, COL_BROWN)
    // player, left
    target.fillCircle(26, 70, 7, COL_BLUE)
    target.fillRect(22, 77, 8, 19, COL_BLUE)
    // opponent, right
    target.fillCircle(134, 70, 7, COL_RED)
    target.fillRect(130, 77, 8, 19, COL_RED)
    // blades
    target.drawLine(34, 74, 126, 74, COL_WHITE)
    // cue near the opponent
    if (feRoundActive) {
        if (feMode === 0) {
            // incoming attack
            target.drawLine(114, 64, 104, 64, COL_RED)
            target.fillTriangle(104, 60, 104, 68, 98, 64, COL_RED)
        } else {
            // open target
            target.fillCircle(134, 56, 5, COL_GREEN)
        }
    }
}

function drawBoxing(target: Image) {
    target.fillRect(0, 0, W, 120, COL_NAVY)
    target.fillRect(0, 100, W, 20, COL_TAN)
    target.drawLine(0, 100, W - 1, 100, COL_BROWN)
    // ring ropes
    target.drawLine(0, 66, W - 1, 66, COL_RED)
    target.drawLine(0, 70, W - 1, 70, COL_BLUE)
    // player
    target.fillCircle(40, 84, 9, COL_BLUE)
    target.fillRect(33, 93, 14, 15, COL_BLUE)
    // opponent
    target.fillCircle(120, 84, 9, COL_RED)
    target.fillRect(113, 93, 14, 15, COL_RED)
    // cue: red glove coming in, or your blue glove up
    if (bxMode === 0) {
        if (bxButton === 0) target.fillRect(88, 76, 10, 10, COL_RED)
        else target.fillRect(98, 76, 10, 10, COL_RED)
    } else {
        if (bxButton === 0) target.fillCircle(54, 78, 5, COL_LIGHTBLUE)
        else target.fillCircle(62, 82, 5, COL_LIGHTBLUE)
    }
}

function drawDiving(target: Image) {
    // sky
    target.fillRect(0, 0, W, 60, COL_LIGHTBLUE)
    // water
    target.fillRect(0, 60, W, 60, COL_BLUE)
    for (let y = 64; y < 120; y += 8) {
        for (let x = 0; x < W; x += 12) {
            target.drawLine(x, y, x + 6, y, COL_LIGHTBLUE)
        }
    }
    // platform
    target.fillRect(20, 30, 40, 4, COL_BROWN)
    target.fillRect(56, 30, 4, 30, COL_BROWN)
    // diver
    target.fillCircle(40, Math.round(dvPlayerY), 3, COL_YELLOW)
}

// ---------------------------------------------------------------- states

function startNewGame() {
    practiceMode = false
    unscored = false
    quickPlay = false
    playOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    playPos = 0
    scores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    clearSave()
    startIntro(0)
}

function startQuickPlay(preview: boolean = true) {
    practiceMode = false
    unscored = false
    quickPlay = true
    scores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    playOrder = []
    while (playOrder.length < QUICK_EVENTS) {
        const id = randint(0, NUM_EVENTS - 1)
        let dup = false
        for (let k = 0; k < playOrder.length; k++) {
            if (playOrder[k] === id) dup = true
        }
        if (!dup) playOrder.push(id)
    }
    playPos = 0
    if (preview) toQuickPreview()
    else startIntro(playOrder[0])
}

function toQuickPreview() {
    phase = "quickpreview"
    practiceMode = false
    unscored = false
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    addCenter("QUICK PLAY", 4, COL_YELLOW, image.font8)
    for (let k = 0; k < playOrder.length; k++) {
        addCenter((k + 1) + " " + EVENT_NAMES[playOrder[k]], 28 + k * 13, COL_WHITE, image.font5)
    }
    addCenter("5 EVENTS  500 POINTS", 90, COL_TAN, image.font5)
    promptText = "A START   B MENU"
    promptLabel = addCenter(promptText, 104, COL_LIGHTBLUE, image.font5)
    promptAt = gameMillis()
    inputLockUntil = gameMillis() + 300
}

function updateQuickPreview(now: number, pressA: boolean, pressB: boolean) {
    if (now > inputLockUntil) {
        if (pressA) {
            music.playTone(660, 60)
            startIntro(playOrder[0])
            return
        }
        if (pressB) {
            toMenu()
            return
        }
    }
    blinkPrompt(now)
}

function toMenu() {
    phase = "menu"
    practiceMode = false
    unscored = false
    quickPlay = false
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    const items = ["PRACTICE", "RECORDS", "QUICK PLAY 5", soundOn ? "SOUND ON" : "SOUND OFF"]
    addCenter("MENU", 2, COL_YELLOW, image.font8)
    for (let k = 0; k < items.length; k++) {
        const sel = k === menuPick
        addLabel((sel ? "> " : "  ") + items[k], 24, 30 + k * 16, sel ? COL_GREEN : COL_WHITE, image.font5)
    }
    addCenter("UP/DOWN PICK   A GO", 96, COL_LIGHTBLUE, image.font5)
    addCenter("B BACK", 108, COL_LIGHTBLUE, image.font5)
    inputLockUntil = gameMillis() + 250
}

function updateMenu(now: number, pressA: boolean, pressB: boolean, pressUp: boolean, pressDown: boolean) {
    if (now <= inputLockUntil) return
    if (pressUp) {
        menuPick = (menuPick + 3) % 4
        music.playTone(520, 20)
        toMenu()
        return
    }
    if (pressDown) {
        menuPick = (menuPick + 1) % 4
        music.playTone(520, 20)
        toMenu()
        return
    }
    if (pressB) {
        toTitle()
        return
    }
    if (pressA) {
        if (menuPick === 0) toPracticeMenu()
        else if (menuPick === 1) toRecords()
        else if (menuPick === 2) startQuickPlay(true)
        else {
            soundOn = !soundOn
            saveSound()
            if (soundOn) music.playTone(660, 60)
            toMenu()
        }
    }
}

function recordRow(i: number): string {
    return scoreRow(i + 1, i, bestScores[i])
}

function toRecords() {
    phase = "records"
    practiceMode = false
    unscored = false
    quickPlay = false
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    addCenter("RECORDS", 2, COL_YELLOW, image.font8)
    addCenter("BEST " + bestTotal + "  QUICK " + quickBestTotal, 12, COL_TAN, image.font5)
    for (let i = 0; i < 7; i++) addLabel(recordRow(i), 2, 22 + i * 9, COL_WHITE, image.font5)
    for (let i = 7; i < NUM_EVENTS; i++) addLabel(recordRow(i), 81, 22 + (i - 7) * 9, COL_WHITE, image.font5)
    addCenter("HOLD A+B TO RESET", 88, COL_LIGHTBLUE, image.font5)
    addCenter("B BACK", 100, COL_LIGHTBLUE, image.font5)
    recordsHold = 0
    inputLockUntil = gameMillis() + 250
}

function updateRecords(now: number, a: boolean, b: boolean, dt: number, pressB: boolean) {
    if (now <= inputLockUntil) return
    if (a && b) {
        recordsHold += dt
        if (recordsHold >= 0.9) {
            bestTotal = 0
            quickBestTotal = 0
            for (let i = 0; i < NUM_EVENTS; i++) bestScores[i] = 0
            saveBests()
            toRecords()
            addCenter("RECORDS CLEARED", 110, COL_GREEN, image.font5)
            music.playTone(660, 80)
        }
        return
    }
    recordsHold = 0
    if (pressB) toMenu()
}

function toNewGameConfirm() {
    phase = "confirmnew"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    addCenter("START NEW GAME?", 30, COL_WHITE, image.font8)
    addCenter("SAVED PROGRESS WILL BE LOST", 50, COL_RED, image.font5)
    promptText = "A YES   B NO"
    promptLabel = addCenter(promptText, 84, COL_LIGHTBLUE, image.font5)
    promptAt = gameMillis()
    inputLockUntil = gameMillis() + 350
}

function updateNewGameConfirm(now: number, pressA: boolean, pressB: boolean) {
    if (now > inputLockUntil) {
        if (pressA) {
            startNewGame()
            return
        }
        if (pressB) {
            toTitle()
            return
        }
    }
    blinkPrompt(now)
}

function updateTitle(now: number, pressA: boolean, pressB: boolean, pressUp: boolean, pressDown: boolean) {
    if (now > inputLockUntil) {
        if (pressA) {
            music.playTone(660, 60)
            if (hasSave()) resumeSave()
            else startNewGame()
            return
        }
        if (pressDown && hasSave()) {
            music.playTone(520, 60)
            toNewGameConfirm()
            return
        }
        if (pressB) {
            music.playTone(520, 60)
            toMenu()
            return
        }
        if (pressUp && hasSave()) {
            music.playTone(700, 60)
            resumeSave()
            return
        }
    }
    blinkPrompt(now)
}

function hasSave(): boolean {
    const raw = settings.readString(SAVE_KEY)
    if (!raw) return false
    const n = parseInt(raw.split(";")[0])
    return n > 0 && n < NUM_EVENTS
}

function clearSave() {
    settings.writeString(SAVE_KEY, "")
}

function writeSave(next: number) {
    let s = "" + next
    for (let i = 0; i < scores.length; i++) s += ";" + scores[i]
    settings.writeString(SAVE_KEY, s)
}

function resumeSave() {
    const raw = settings.readString(SAVE_KEY)
    if (!raw) return
    const parts = raw.split(";")
    const next = parseInt(parts[0])
    if (!(next > 0 && next < NUM_EVENTS)) return
    for (let i = 0; i < scores.length; i++) {
        const v = i + 1 < parts.length ? parseInt(parts[i + 1]) : 0
        scores[i] = isNaN(v) ? 0 : v
    }
    practiceMode = false
    startIntro(next)
}

function toPracticeMenu() {
    phase = "practice"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    practiceMode = true
    unscored = false
    addCenter("PRACTICE", 4, COL_YELLOW, image.font8)
    practiceNameLabel = addCenter(EVENT_NAMES[practicePick], 40, COL_WHITE, image.font8)
    practiceGoalLabel = addCenter("GOAL: " + EVENT_TARGETS[practicePick], 56, COL_GREEN, image.font5)
    addCenter("UP / DOWN: PICK", 86, COL_WHITE, image.font5)
    addCenter("A: START   B: BACK", 96, COL_LIGHTBLUE, image.font5)
    inputLockUntil = gameMillis() + 250
}

function updatePracticeMenu(now: number, pressA: boolean, pressB: boolean, pressUp: boolean, pressDown: boolean) {
    if (pressUp) practicePick = (practicePick + NUM_EVENTS - 1) % NUM_EVENTS
    if (pressDown) practicePick = (practicePick + 1) % NUM_EVENTS
    eventNo = practicePick
    if (practiceNameLabel && practiceNameLabel.text !== EVENT_NAMES[practicePick]) {
        setCenterText(practiceNameLabel, EVENT_NAMES[practicePick])
        setCenterText(practiceGoalLabel, "GOAL: " + EVENT_TARGETS[practicePick])
        music.playTone(520, 20)
    }
    if (now > inputLockUntil) {
        if (pressA) {
            music.playTone(660, 60)
            startCountdown()
        } else if (pressB) {
            toMenu()
        }
    }
}

function updateIntro(now: number, pressA: boolean, pressB: boolean) {
    if (now > inputLockUntil) {
        if (pressA) {
            music.playTone(660, 60)
            startCountdown()
            return
        }
        if (pressB) {
            music.playTone(520, 60)
            if (practiceMode) toPracticeMenu()
            else {
                unscored = true
                startCountdown()
            }
            return
        }
    }
    blinkPrompt(now)
}

function scoreWord(sc: number): string {
    if (sc >= 80) return "GREAT!"
    if (sc >= 50) return "GOOD!"
    if (sc >= 20) return "NICE TRY"
    return "KEEP GOING"
}

function startCountdown(fast: boolean = false) {
    phase = "countdown"
    clearAll()
    scene.setBackgroundColor(COL_BLACK)
    addCenter(eventLabel(), 6, COL_LIGHTBLUE, image.font5)
    addCenter(EVENT_NAMES[eventNo], 16, COL_YELLOW, image.font8)
    addCenter(EVENT_HINT1[eventNo], 84, COL_WHITE, image.font5)
    addCenter(EVENT_HINT2[eventNo], 92, COL_WHITE, image.font5)
    addCenter("GET READY", 34, COL_TAN, image.font5)
    cdFast = fast
    cdLabel = addCenter(fast ? "GO!" : "3", 46, COL_WHITE, image.scaledFont(image.font8, 2))
    cdUntil = gameMillis() + (fast ? 700 : 1800)
    music.playTone(fast ? 660 : 440, 40)
}

function updateCountdown(now: number) {
    if (cdUntil <= 0) return
    if (now >= cdUntil) {
        cdUntil = 0
        beginEvent(eventNo)
        return
    }
    if (cdFast) return
    const n = Math.ceil((cdUntil - now) / 600)
    const txt = n >= 3 ? "3" : n === 2 ? "2" : "1"
    if (cdLabel.text !== txt) {
        setCenterText(cdLabel, txt)
        music.playTone(n >= 3 ? 520 : n === 2 ? 600 : 680, 40)
    }
}

function updateResult(now: number, pressA: boolean, pressB: boolean, pressDown: boolean) {
    if (now > inputLockUntil) {
        if (unscored) {
            if (pressA) {
                startCountdown(true)
                return
            }
            if (pressB) {
                unscored = false
                startIntro(eventNo)
                return
            }
            blinkPrompt(now)
            return
        }
        if (pressA) {
            if (practiceMode) {
                if (eventNo < NUM_EVENTS - 1) {
                    practicePick = eventNo + 1
                    startIntro(eventNo + 1)
                } else {
                    toPracticeMenu()
                }
            } else if (hasNext()) {
                nextEvent()
            } else {
                toFinal()
            }
            return
        }
        if (pressB) {
            if (practiceMode) toPracticeMenu()
            else startCountdown(true)
            return
        }
        if (pressDown && !practiceMode) {
            toTitle()
            return
        }
    }
    blinkPrompt(now)
}

function updateFinal(now: number, pressA: boolean) {
    if (pressA && now > inputLockUntil) {
        // Quick play: start a new set of 5 events. The 13 event save stays.
        if (quickPlay) {
            startQuickPlay(false)
            return
        }
        scores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        practiceMode = false
        clearSave()
        toTitle()
        return
    }
    blinkPrompt(now)
}

// ---------------------------------------------------------------- main loop

function initGame() {
    loadBests()
    loadSound()
    scene.centerCameraAt(80, 60)
    scene.createRenderable(-2, function (target: Image) {
        drawBackdrop(target)
    })
    scene.createRenderable(50, function (target: Image) {
        if (phase === "weightlifting") drawBarbell(target)
    })
    scene.createRenderable(100, function (target: Image) {
        for (let i = 0; i < labels.length; i++) {
            const l = labels[i]
            if (l.text) {
                const w = l.text.length * l.font.charWidth
                const h = l.font.charWidth >= 12 ? 18 : 9
                const bg = (l.color === COL_BLACK || l.color === COL_BROWN || l.color === COL_BLUE || l.color === COL_NAVY) ? COL_WHITE : COL_BLACK
                target.fillRect(l.x - 2, l.y - 1, w + 4, h, bg)
                target.print(l.text, l.x, l.y, l.color, l.font)
            }
        }
        if (paused) {
            target.fillRect(18, 30, 124, 44, COL_BLACK)
            target.fillRect(20, 32, 120, 40, COL_NAVY)
            target.print("PAUSED", 62, 37, COL_YELLOW, image.font8)
            target.print("A RESUME  B QUIT", 40, 50, COL_WHITE, image.font5)
            target.print("UP RESTART", 50, 60, COL_LIGHTBLUE, image.font5)
        }
    })
    toTitle()
}

game.onUpdate(function () {
    const now = gameMillis()
    let dt = (now - lastMs) / 1000
    if (lastMs === 0 || dt <= 0 || dt > 0.15) dt = 1 / 30
    lastMs = now

    const a = controller.A.isPressed()
    const b = controller.B.isPressed()
    const u = controller.up.isPressed()
    const d = controller.down.isPressed()
    let pressA = a && !prevA
    let pressB = b && !prevB
    let pressUp = u && !prevUp
    let pressDown = d && !prevDown
    prevA = a
    prevB = b
    prevUp = u
    prevDown = d

    if (!started) {
        started = true
        initGame()
        return
    }

    if (paused) {
        if (pressA) {
            resumeGame()
            return
        }
        if (pressB) {
            quitToTitle()
            return
        }
        if (pressUp) {
            restartEvent()
            return
        }
        return
    }

    if (isPlayPhase() && a && b) {
        pauseHold += dt
        if (pauseHold >= 0.8) {
            pauseGame()
            return
        }
    } else {
        pauseHold = 0
    }

    limitTick(now)

    if (phase === "title") {
        updateTitle(now, pressA, pressB, pressUp, pressDown)
    } else if (phase === "confirmnew") {
        updateNewGameConfirm(now, pressA, pressB)
    } else if (phase === "menu") {
        updateMenu(now, pressA, pressB, pressUp, pressDown)
    } else if (phase === "quickpreview") {
        updateQuickPreview(now, pressA, pressB)
    } else if (phase === "records") {
        updateRecords(now, a, b, dt, pressB)
    } else if (phase === "practice") {
        updatePracticeMenu(now, pressA, pressB, pressUp, pressDown)
    } else if (phase === "intro") {
        updateIntro(now, pressA, pressB)
    } else if (phase === "countdown") {
        updateCountdown(now)
    } else if (phase === "race") {
        updateSprint(now, pressA, pressB, dt)
    } else if (phase === "hurdles") {
        updateHurdles(now, pressA, pressB, pressUp, dt)
    } else if (phase === "longjump") {
        updateLongJump(now, pressA, pressB, pressUp, dt)
    } else if (phase === "weightlifting") {
        updateWeightlifting(now, pressA, pressB, dt)
    } else if (phase === "archery") {
        updateArchery(now, pressA, pressB, dt)
    } else if (phase === "shooting") {
        updateShooting(now, pressUp, dt)
    } else if (phase === "basketball") {
        updateBasketball(now, pressA, pressUp, dt)
    } else if (phase === "highjump") {
        updateHighJump(now, pressA, pressB, pressUp, dt)
    } else if (phase === "swimming") {
        updateSwimming(now, pressUp, pressDown, dt)
    } else if (phase === "balance") {
        updateGymnastics(now, dt)
    } else if (phase === "fencing") {
        updateFencing(now, pressA, pressB, dt)
    } else if (phase === "boxing") {
        updateBoxing(now, pressA, pressB, dt)
    } else if (phase === "diving") {
        updateDiving(now, pressA, pressUp, dt)
    } else if (phase === "result") {
        updateResult(now, pressA, pressB, pressDown)
    } else if (phase === "final") {
        updateFinal(now, pressA)
    }
})
