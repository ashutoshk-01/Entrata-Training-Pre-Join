let currentSong = new Audio();
let songs;
let currFolder;
let songUL
function convertSecondsToMinutes(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}

async function getSongs(folder) {
    currFolder = folder;
    let a = await fetch(`http://127.0.0.1:3000/Project2_SpotifyClone/${folder}/`);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    console.log(as);
    songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1]);
        }
    }


    // Show all the songs in the playlist
    songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];

    for (const song of songs) {
        let formattedSong = song.replaceAll("%20", " ").replace(".mp3", "");
        let [songName, movieName] = formattedSong.split(" - ");
        songUL.innerHTML =
            songUL.innerHTML +
            ` <li>
             <img class="invert" src="music.svg" alt="">
                 <div class="songInfo">
                     <div>${songName || "Unknown Song"}</div>
                     <div>${movieName || "Unknown Movie"}</div>
                 </div>
                 <div class="playNow">
                     <span>Play Now</span>
                     <img class="invert" src="play.svg" alt="">
                 </div>
             </li>`;
    }

    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", () => {
            const songName = e.querySelector(".songInfo").getElementsByTagName("div")[0].innerHTML.trim() +
                " - " +
                e.querySelector(".songInfo").getElementsByTagName("div")[1].innerHTML.trim() +
                ".mp3";
            playMusic(songName);
        });
    });

}

const playMusic = (track, pause = false) => {
    // let audio = new Audio("/Project2_SpotifyClone/songs/" + track);
    currentSong.src = `/Project2_SpotifyClone/${currFolder}/` + track;
    if (!pause) {
        currentSong.play();
        play.src = "pause.svg";
    }
    let songName = track.replaceAll("%20", " ").replace(".mp3", "");
    document.querySelector(".songinfo").innerHTML = songName
    document.querySelector(".songtime").innerHTML = "00.00 / 00.00";



};

async function getAlbums(){
    let a = await fetch(`http://127.0.0.1:3000/Project2_SpotifyClone/songs/`);
    let div = await a.text();
    console.log(div);
}

async function main() {
    // Get the list of all the songs
    await getSongs("songs/cs");
    let firstsong = songs[0].replaceAll("%20", " ");
    playMusic(firstsong, true)

    //Get albums

    getAlbums()

    //Attach an event listener to play , next and previous 
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            play.src = "pause.svg";
        }
        else {
            currentSong.pause();
            play.src = "play.svg";
        }
    })

    //Listen for time update event

    currentSong.addEventListener("timeupdate", () => {
        // Check if duration is valid
        if (!isNaN(currentSong.duration)) {
            document.querySelector(".songtime").innerHTML =
                `${convertSecondsToMinutes(currentSong.currentTime)} / ${convertSecondsToMinutes(currentSong.duration)}`;
        } else {
            document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
        }

        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    });

    document.querySelector(".seekbar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";

        currentSong.currentTime = (currentSong.duration * percent) / 100;
    })

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = 0;
    })

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = -100 + "%";
    })

    //Add an event listener previous and next

    previous.addEventListener("click", () => {
        //    console.log(currentSong.src.split("/").slice(-1)[0])
        //   console.log(songs)
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        console.log(index)
        //   let n = songs.length
        //   currentSong = songs[(index + 1) % n];
        if ((index - 1) >= 0) {
            playMusic(songs[index - 1])
        }

    })

    next.addEventListener("click", () => {
        console.log(currentSong.src)
        console.log(currentSong.src.split("/").slice(-1)[0])
        console.log(songs)
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        console.log(index)


        let n = songs.length
        playMusic(songs[(index + 1) % n]);
        //   if((index + 1) < songs.length)
        //   {
        //     playmusic(songs[index + 1])
        //   }

    })

    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        console.log(e.target.value)
        currentSong.volume = parseInt(e.target.value) / 100;
    })


    document.querySelector("#volumesvg").addEventListener("click", () => {
        currentSong.volume = 0;
    })

    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            songUL.innerHTML = "";
            await getSongs(`songs/${item.currentTarget.dataset.folder}`);
        })
    })
}
main();
