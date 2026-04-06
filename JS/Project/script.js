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
    let a = await fetch(`${folder}/`);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        let decodedHref = decodeURIComponent(element.href).replaceAll('\\', '/');
        if (decodedHref.endsWith(".mp3")) {
            // Splitting by '/' and popping the last element robustly gets the filename even if Base URI mangles the path
            songs.push(decodedHref.split('/').pop());
        }
    }


    // Show all the songs in the playlist
    songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];

    for (const song of songs) {
        let formattedSong = song.replaceAll("%20", " ").replace(".mp3", "");
        let [songName, movieName] = formattedSong.split(" - ");
        songUL.innerHTML =
            songUL.innerHTML +
            ` <li data-song="${song}">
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
            const songName = e.dataset.song;
            playMusic(songName);
        });
    });

}

const playMusic = (track, pause = false) => {
    // let audio = new Audio("/Project2_SpotifyClone/songs/" + track);
    currentSong.src = `${currFolder}/${track}`;
    if (!pause) {
        currentSong.play();
        play.src = "pause.svg";
    }
    let songName = track.replaceAll("%20", " ").replace(".mp3", "");
    document.querySelector(".songinfo").innerHTML = songName
    document.querySelector(".songtime").innerHTML = "00.00 / 00.00";



};
async function displayAlbums() {
    try {
        let response = await fetch(`songs/`);
        let htmlContent = await response.text();
        let div = document.createElement("div");
        div.innerHTML = htmlContent;
        let anchors = div.getElementsByTagName("a");
        let cardContainer = document.querySelector(".cardContainer")
        let array = Array.from(anchors);
        for (let i = 0; i < array.length; i++) {
            let anchor = array[i]
            let decodedHref = decodeURIComponent(anchor.href).replaceAll('\\', '/');
            let pathParts = decodedHref.split('/').filter(p => p !== "");
            let folder = pathParts[pathParts.length - 1]; // Robustly get the last folder name

            if (!folder || folder === "songs" || folder.includes(".")) continue; // Skip parent directory and files like .htaccess

            // Try fetching metadata for the folder
            try {
                let metadataResponse = await fetch(`songs/${folder}/info.json`);
                if (!metadataResponse.ok) {
                    console.error(`Metadata not found for folder: ${folder}`);
                    continue;
                }
                let metadata = await metadataResponse.json();
                // console.log(metadata);
                cardContainer.innerHTML = cardContainer.innerHTML +
                    `<div data-folder="${folder}" class="card ">
                        <div class="play">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5"
                                    stroke-linejoin="round" />
                            </svg>
                        </div>
                        <img src="songs/${folder}/cover.jpg" alt="">
                        <h2>${metadata.title}</h2>
                        <p>${metadata.description}</p>
                        </div>`
            } catch (metadataError) {
                console.error(`Error fetching metadata for folder: ${folder}`, metadataError);
            }
        }
    } catch (error) {
        console.error("Error fetching albums:", error);
    }

    Array.from(document.getElementsByClassName("card")).forEach(card => {
        card.addEventListener("click", async () => {
            const folder = card.dataset.folder; // Correctly fetch the folder name
            songUL.innerHTML = ""; // Clear the song list
            await getSongs(`songs/${folder}`); // Fetch and display songs for the selected folder
        });
    });

}

async function main() {
    // Get the list of all the songs
    await getSongs("songs/cs");
    let firstsong = songs[0].replaceAll("%20", " ");
    playMusic(firstsong, true)


    //Display all the albums on the page
    displayAlbums()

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
        let currentFilename = decodeURIComponent(currentSong.src).replaceAll('\\', '/').split('/').pop();
        let index = songs.indexOf(currentFilename);
        if ((index - 1) >= 0) {
            playMusic(songs[index - 1])
        }
    })

    next.addEventListener("click", () => {
        let currentFilename = decodeURIComponent(currentSong.src).replaceAll('\\', '/').split('/').pop();
        let index = songs.indexOf(currentFilename);
        let n = songs.length
        playMusic(songs[(index + 1) % n]);
    })

    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        currentSong.volume = parseInt(e.target.value) / 100;

    })


    document.querySelector("#volumesvg").addEventListener("click", (e) => {
        if (e.target.src.includes("volume.svg")) {
            currentSong.volume = 0;
            e.target.src = e.target.src.replace("volume.svg", "mute.svg");
            document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
        } else {
            e.target.src = e.target.src.replace("mute.svg", "volume.svg");
            currentSong.volume = 0.1;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 10;
        }
    });





}
main();
