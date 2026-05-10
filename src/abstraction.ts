// oop - abstraction

// idea
//implemenation pore korbo.

/*
1. interface
2. abstract class

*/

//idea

// interface MediaPlayer {
//     play(): void;
//     pause(): void;
//     stop(): void;
// }

// //implementation
// class MusicPlayer implements MediaPlayer{
// play(): void {
//     console.log('Playing music..')
// }

// pause(): void {
//     console.log('Music Paused...')
// }

// stop(): void {
//     console.log('Music Stopped....')
// }
// }

// const RakibPlayer = new MusicPlayer()

// RakibPlayer.pause()



abstract class MediaPlayer {
   abstract play(): void;
   abstract pause(): void;
   abstract stop(): void;

}

//implemention
class RakibPlayer extends MediaPlayer {
    play(): void {
        console.log('Playing Music....')
    }
    pause(): void {
        console.log("Music Paused")
    }
    stop(): void {
        console.log("Music Stopped....")
    }
}

const rakibPlayer1 = new RakibPlayer()

rakibPlayer1.pause()