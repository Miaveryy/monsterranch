//// ==UserScript==
// @name         all counter 5.5.4
// @namespace    http://tampermonkey.net/
// @version      5.5.4
// @description  Gotta catch em all
// @author       Robo, Miaveryy
// @match        https://beta.monsterranch.io/explore.php
// @match        https://monsterranch.io/explore.php
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    // Preload the Gold sound audio
    const goldSound = new Audio('https://files.catbox.moe/h3iouw.mp3');
    goldSound.preload = 'auto';
    goldSound.volume = 1;

    /// Fix top alignment between explore area and encounter panel
    (function () {
        const info = document.querySelector('.mws-form-message.info');
        if (!info) return;

        const br = info.nextElementSibling;
        if (!br || br.tagName !== 'BR') return;

        // Observe style/class changes on the info box
        const observer = new MutationObserver(() => {
            const hidden =
                  info.style.display === 'none' ||
                  info.classList.contains('hidden') ||
                  info.offsetHeight === 0;

            br.style.display = hidden ? 'none' : '';
        });

        observer.observe(info, {
            attributes: true,
            attributeFilter: ['style', 'class']
        });
    })();

    // Save counts to local storage, so when refreshing during the day it won't refresh back to zero
    function saveCounts() {
    localStorage.setItem('E_count', E_count);
    localStorage.setItem('S_count', S_count);
    localStorage.setItem('N_count', N_count);
    localStorage.setItem('goldCount', goldCount);
    localStorage.setItem('metalCount', metalCount);
    localStorage.setItem('ghostCount', ghostCount);
    localStorage.setItem('darkCount', darkCount);
    }

    //Reset count at this particular computer time
    const RESET_HOUR = 0; // 0 = 12am, 6 = 6am, 12 = noon
    const RESET_MINUTE = 0;

    function checkDailyReset() {
        const now = new Date();

        const lastReset = localStorage.getItem('lastResetDate');
        const today = now.toDateString();

        if ((now.getHours() > RESET_HOUR || (now.getHours() === RESET_HOUR && now.getMinutes() >= RESET_MINUTE)) && lastReset !== today) {
            // Save yesterday into history before wiping
            saveDailyHistory();

            // Reset counters
            E_count = 0;
            S_count = 0;
            N_count = 0;
            goldCount = 0;
            metalCount = 0;
            ghostCount = 0;
            darkCount = 0;

            // Save reset date
            localStorage.setItem('lastResetDate', today);

            // Save cleared counters
            saveCounts();
        }
    }


    function saveDailyHistory() {
    // Placeholder for future daily history feature
    }

    var E_count = Number(localStorage.getItem('E_count')) || 0;
    var S_count = Number(localStorage.getItem('S_count')) || 0;
    var N_count = Number(localStorage.getItem('N_count')) || 0;
    var goldCount = Number(localStorage.getItem('goldCount')) || 0;
    var metalCount = Number(localStorage.getItem('metalCount')) || 0;
    var ghostCount = Number(localStorage.getItem('ghostCount')) || 0;
    var darkCount = Number(localStorage.getItem('darkCount')) || 0;


    checkDailyReset();



    $('#mws-explore-area').append(`
    <div id='divEncounters'>
            Encounters - <span id='E_Count'>0</span> <br>
            Special - <span id='S_Count'>0</span>
            <button id="specialDropdownBtn" style="font-size:10px; margin-left:4px;">▼</button>

            <div id="specialDropdownContent" style="display:none; margin-top:4px; font-size:11px;">
                  Gold: <span id="goldCount">0</span><br>
                  Metal: <span id="metalCount">0</span><br>
                  Ghost: <span id="ghostCount">0</span><br>
                  Dark: <span id="darkCount">0</span>

        </div>
    </div>
    `);

    $('#specialDropdownBtn').click(function() {
        $('#specialDropdownContent').slideToggle(); // show/hide the breakdown
    });

    const divEncounters = document.getElementById('divEncounters');
    divEncounters.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    divEncounters.style.color = 'white';
    divEncounters.style.padding = '8px';
    divEncounters.style.width = '150px';
    divEncounters.style.position = 'absolute';
    divEncounters.style.fontSize = '12px';
    divEncounters.style.left = '10px';
    divEncounters.style.top = '60%';
    divEncounters.style.borderRadius = '8px';
    divEncounters.style.boxSizing = 'border-box';
    divEncounters.style.transition = 'height 0.15s'; // smooth height change
    divEncounters.style.zIndex = 9999;


    // Style the dropdown so it doesn't shift the box
    const dropdown = document.getElementById('specialDropdownContent');
    dropdown.style.display = 'none';
    dropdown.style.marginTop = '4px'; // spacing inside the box
    dropdown.style.fontSize = '11px';

    const encounterStats = document.getElementById('encounterStats');
    encounterStats.style.display = 'none';


    function UpdateCount() {

        saveCounts();

        var countElement1 = document.getElementById("E_Count");
        if (countElement1) countElement1.textContent = E_count;

        var countElement2 = document.getElementById("S_Count");
        if (countElement2) countElement2.textContent = S_count;

        var countElement3 = document.getElementById("N_Count");
        if (countElement3) countElement3.textContent = N_count;

        var countElement4 = document.getElementById("goldCount");
        if (countElement4) countElement4.textContent = goldCount;

        var countElement5 = document.getElementById("darkCount");
        if (countElement5) countElement5.textContent = darkCount;

        var countElement6 = document.getElementById("metalCount");
        if (countElement6) countElement6.textContent = metalCount;

        var countElement7 = document.getElementById("ghostCount");
        if (countElement7) countElement7.textContent = ghostCount;

    };

    // Create an instance of MutationObserver
    const observer = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
            if (mutation.type === 'childList') {
                const target = mutation.target;
                const text = target.textContent.toLowerCase();

            // Skip anything inside your flipbook UI
            if (document.getElementById('tmMonsterLogBox')?.contains(target)) return;

                if (text.includes('gold')) {
                    $(target).css({
                        'color': '#EA9A53',
                        /*'background-image': 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")'*/
                    });
                    goldSound.play();
                    S_count++;E_count++;goldCount++;

                } else if (text.includes('metal')) {
                    $(target).css({
                        'color': '#EA9A53',
                        /*'background-image': 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")'*/
                    });
                    goldSound.play();
                    S_count++;E_count++;metalCount++;

                } else if (text.includes('ghost')) {
                    $(target).css({
                        'color': '#EA9A53',
                        /*'background-image': 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")'*/
                    });
                    goldSound.play();
                   S_count++;E_count++;ghostCount++;

                } else if (text.includes('dark')) {
                    $(target).css({
                        'color': '#EA9A53',
                        /*'background-image': 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")'*/
                    });
                    goldSound.play();
                    S_count++;E_count++;darkCount++;

                } else if (text.includes('encountered')) {
                    $(target).css({
                        'color': '#ffffff',
                    });
                    E_count++;
                } else if (text.includes('keep')) {
                    $(target).css({
                        'color': '#ffffff',
                    });
                    N_count++;
                } else {
                    $(target).css({
                        'color': '#ffffff',
                    });
                    $(target).find('a').css('color', '#FEC814');
                }
                UpdateCount();
            }
        });
    });

    // Configuration of the observer
    const config = { childList: true, subtree: true };

    // Start observing the target node
    const targetNode = document.getElementById('mws-explore-encounter');
    if (targetNode) {
        observer.observe(targetNode, config);
    }

    // Set to keep track of containers where audio has already been played
    let playedContainers = new Set();

    // Function to change text color and play audio
    function highlightAndPlayAudio() {
        try {
            // Select all elements with class 'swal2-html-container'
            let containers = document.querySelectorAll('.swal2-html-container');

            // Loop through each container
            containers.forEach(container => {
                // Check if the word "shiny" or "gold" appears in this container's text content
                if (container.textContent.toLowerCase().includes('shiny') || container.textContent.toLowerCase().includes('gold') || container.textContent.toLowerCase().includes('metal') || container.textContent.toLowerCase().includes('ghost') || container.textContent.toLowerCase().includes('dark')) {
                    // Check if audio has already been played for this container
                    if (!playedContainers.has(container)) {
                        // Change text color of all text nodes within the container
                        changeTextColor(container, '#f5455f');

                        // Add container to the set of played containers
                        playedContainers.add(container);

                        // Log message to console for debugging
                        console.log('Audio played!');
                    }
                } else {
                    // Remove container from the set if "shiny" or "gold" no longer appears
                    playedContainers.delete(container);

                    // Reset text color if neither "shiny" nor "gold" is found
                    changeTextColor(container, '');
                }
            });
        } catch (error) {
            console.error('Error occurred:', error);
        }
    }

    // Function to play audio with handling for browser restrictions
    function playAudio(url) {
        let audio = new Audio(url);
        audio.addEventListener('canplaythrough', function() {
            audio.play();
        });
        audio.addEventListener('ended', function() {
            audio.remove(); // Clean up the audio element after playback
        });
        audio.addEventListener('error', function() {
            console.error('Error playing audio:', audio.error);
        });
        audio.volume = 1; // Ensure audio is not muted
        audio.play();
    }

    // Function to change text color of all text nodes within a given container
    function changeTextColor(container, color) {
        // Traverse through all child nodes of the container
        container.childNodes.forEach(node => {
            // Apply color style to text nodes (Node.TEXT_NODE)
            if (node.nodeType === Node.TEXT_NODE) {
                node.parentNode.style.color = color;
            }
            // Apply color style to anchor elements (Node.ELEMENT_NODE)
            else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'A') {
                node.style.color = color || '#FEC814'; // Set color to default if color is falsy
            }
        });
    }

    // Check periodically (every 1 second) for changes in the content
    setInterval(highlightAndPlayAudio, 1000);

    // Additional styling for buttons
    GM_addStyle(`
        #Fixes {
            position: absolute;
            bottom: -45px;
            right: 25px;
        }
        #Fixesz {
            position: absolute;
            bottom: -100px;
            right: 25px;
        }
    `);

    ////////////////////////////////////////////
    ////////MONSTER HISTORY LOG & BATTLE LOG//////
    ////////////////////////////////////////////

     //Wrapper for Monsterlog and Battlelog
    let wrapper = document.getElementById("UtilityBoxesWrapper");
    if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.id = "UtilityBoxesWrapper";
        wrapper.style.cssText = `
        position: relative;
        margin-top: 8px;
        display: flex;        /* side by side */
        align-items: flex-start;
        gap: 8px;             /* space between monster log and battle log */
        z-index: 1000;         /* on top of other elements */
    `;
        document.getElementById("mws-explore-area").appendChild(wrapper);
    }

    // Setting hook to capture monsters
    let hookInterval = setInterval(() => {
        if (typeof unsafeWindow.showMonsterAtCoordCallback === "function") {

            clearInterval(hookInterval);

            const originalShowMonster = unsafeWindow.showMonsterAtCoordCallback;

            unsafeWindow.showMonsterAtCoordCallback = function () {
                if (unsafeWindow.curOpp) {
                    logMonsterEncounter(unsafeWindow.curOpp);

                    // Re-render the page you are currently viewing (keeps your flipbook stuck)
                    showMonsterLog(currentLogIndex);
                }
                return originalShowMonster.apply(this, arguments);
            };
    }
    }, 500);

    // Store last 5 monsters into LocalStorage
    function logMonsterEncounter(monster) {
        let logs = JSON.parse(localStorage.getItem("tm_monsterLogs")) || [];

        logs.unshift({
            name: monster.name,
            level: monster.level,
            gender: monster.gender,
            specialName: monster.specialName,
            image: monster.image,
            time: Date.now()
        });

        if (logs.length > 5) logs = logs.slice(0, 5);

        localStorage.setItem("tm_monsterLogs", JSON.stringify(logs));
    }

    //Inject UI box
    function createMonsterLogUI() {

        if (document.getElementById("tmMonsterLogBox")) return;

        const box = document.createElement("div");
        box.id = "tmMonsterLogBox";
        box.style.cssText = `
        position: relative;
        width: 200px;
        background: #111;
        color: #fff;
        border: 1px solid #666;
        padding: 10px;
        text-align: center;
        z-index: 10;
        font-size: 12px;
        `;

        // Create toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'tmMonsterToggle';
        toggleBtn.textContent = 'Monster History Log';
        toggleBtn.style.cssText = `
        font-size: 12px;
        padding: 4px 8px;
        margin-bottom: 4px;
        cursor: pointer;
        `;
        wrapper.appendChild(toggleBtn);


        // Load saved state from localStorage
        const savedState = localStorage.getItem('monsterLogVisible');
        if (savedState === 'hidden') {
            box.style.display = 'none';
            toggleBtn.style.display = 'block';
        } else {
            box.style.display = 'block';
            toggleBtn.style.display = 'none';
        }

        toggleBtn.onclick = () => {
            box.style.display = 'block';
            toggleBtn.style.display = 'none';
            localStorage.setItem('monsterLogVisible', 'visible');
        };

        box.innerHTML = `
        <div id="tmMonsterLogLabel"></div>
        <div id="tmMonsterLogContent">No encounters</div>
        <br>
        <button id="tmPrev">&lt;</button>
        <button id="tmNext">&gt;</button>
        `;

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✖';
        closeBtn.style.cssText = `
        position: absolute;
        top: 4px;
        right: 4px;
        font-size: 12px;
        cursor: pointer;
        `;

        closeBtn.onclick = () => {
            box.style.display = 'none';      // hide the box
            toggleBtn.style.display = 'block'; // show the toggle button again
            localStorage.setItem('monsterLogVisible', 'hidden')
        };

        box.prepend(closeBtn);

        wrapper.appendChild(box);

        document.getElementById("tmPrev").onclick = prevMonster;
        document.getElementById("tmNext").onclick = nextMonster;
    }



    //Flip back and next logic
    let currentLogIndex = 0; // Start flipbook Current or other page as you wish

    function showMonsterLog(index) {
        let logs = JSON.parse(localStorage.getItem("tm_monsterLogs")) || [];
        if (!logs.length) return;

        if (index < 0) index = 0;
        if (index >= logs.length) index = logs.length - 1;

        currentLogIndex = index;
        let m = logs[index];

        const label = index === 0 ? "Current" : `Last ${index}`;
        document.getElementById("tmMonsterLogLabel").textContent = label;

        // 💗 Reference to the outer box
        const box = document.getElementById("tmMonsterLogBox");

        // reset background first
        box.style.backgroundImage = "";
        box.style.backgroundSize = "cover";

        // only set background if special monster
        if (m.specialName) {
            const type = m.specialName.toLowerCase();
            if (type === "gold") {
                box.style.backgroundImage = 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")';
            } else if (type === "dark") {
                box.style.backgroundImage = 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")';
            } else if (type === "ghost") {
                box.style.backgroundImage = 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")';
            } else if (type === "metal") {
                box.style.backgroundImage = 'url("https://i.ibb.co/4SWhVWP/1704232-008df.gif")';
            }
        }

        document.getElementById("tmMonsterLogContent").innerHTML = `

           <div style="
               background-size: cover;
               padding: 6px;
               font-weight: ${m.specialName ? "bold" : "normal"};
           ">

           <img src="${m.image}" style="max-width:100px;"><br>
           Lv ${m.level} ${m.gender === "M" ? "Male" : "Female"}<br>
           ${m.specialName ? m.specialName + " " : ""}${m.name}
           </div>
       `;
    }

    function prevMonster() {
        showMonsterLog(currentLogIndex + 1);
    }

    function nextMonster() {
        showMonsterLog(currentLogIndex - 1);
    }


     // Call UI and show initial monster (Current or Last 1 or as desired)
    createMonsterLogUI();
    showMonsterLog(currentLogIndex);


    /////////Battle Log////////////

    //Parser
    function parseBattleLine(rawLine) {
        if (!rawLine) return null;

        const parts = rawLine.split("|");
        const type = parts[0];

        switch (type) {

            case "MSG":
                const messageText = parts.slice(1).join("|");

                // If it mentions a Monster fainted, color yellow
                const isFainted = messageText.includes("Fainted") || messageText.includes("fainted");

                return {
                    text: messageText,
                    color: isFainted ? "#ffff66" : "#ffffff"  // yellow if fainted, white otherwise
                };

            case "ATTACK":
                const attackName = parts[3];
                const attackType = parts[4];

                return {
                    text: ` <b>⚔ Attack used:</b>  ${attackName} (${attackType})`,
                    color: "#ff4444",
                    html: true
                };

            case "HPCHANGE":

                const target = parts[0]; // actually type
                const damagedSide = parts[1]; // 0 = opponent, 1 = your monster
                const damage = parseInt(parts[2]);
                const remainingHP = parts[3];

                if (damagedSide === "0") {

                    if (damage < 0) {
                        return {
                            text: `💜 Opponent healed by ${-damage} → ${remainingHP} HP`,
                            color: "#A020F0"
                        };
                    }
                    return {
                        text: `💥 Damage to enemy: ${damage} → ${remainingHP} HP left`,
                        color: "#ff9900"
                    };
                }

                if (damagedSide === "1") {
                    if (damage < 0) {
                        return {
                            text: `💜 You are healed by ${-damage} → ${remainingHP} HP`,
                            color: "#A020F0"
                        };
                    }

                    return {
                        text: `💥 Damage to you: ${damage} → ${remainingHP} HP left` ,
                        color: "#ff9900"
                    };
                };

            case "DEFEAT":

                const defeatedSide = parts[1];

                if (defeatedSide === "0") {
                    return {
                        text: "☠ Enemy defeated!",
                        color: "#ff0000"
                    };
                }

                if (defeatedSide === "1") {
                    return {
                        text: "💀 Your monster was defeated!",
                        color: "#ff5555"
                    };
                };

            case "CLIENT SCRIPT":

            if (parts[1] === "ADD ITEM") {
                const itemData = parts[2].split("^");
                const itemName = itemData[0];
                const quantity = itemData[2];

                return {
                    text: `🎁 Loot: ${itemName} x${quantity}`,
                    color: "#00cc66"
                };
            }

            return {
                text: rawLine,
                color: "#888888"
            };

            case "LEVELUP":
                const newLevel = parts[1].split("-")[1]; // get the new level number

                return {
                    text: `🎉 Your Monster has levelled to ${newLevel}!`,
                    color: "#00ccff"
                };

            default:
                return {
                    text: rawLine,   // show full raw message
                    color: "#888888" // grey so you know it's system-level
                };
        }
    }

    function waitForBattleScriptStartLine() {
        if (typeof unsafeWindow.battleScriptStartLine !== "function") {
            setTimeout(waitForBattleScriptStartLine, 300);
            return;
        }

        injectUI();

        const original = unsafeWindow.battleScriptStartLine;

        unsafeWindow.battleScriptStartLine = function () {
            if (unsafeWindow.battleScript && unsafeWindow.battleScript.length > 0) {
                const rawLine = unsafeWindow.battleScript[0];
                const parsed = parseBattleLine(rawLine);

                if (parsed) {
                    displayLine(parsed.text, parsed.color, parsed.html || false);
                }
            }
            return original.apply(this, arguments);
        };

        displayLine("✓ battleScriptStartLine hooked");
    }

    function injectUI() {
        if (document.getElementById("my-battle-log")) return;

        const box = document.createElement("div");
        box.id = "my-battle-log";
        box.style.cssText = `
        position: relative;
        top: 0;
        width: 360px;
        height: 190px;
        background: rgba(0,0,0,0.85);
        color: #eee;
        font-family: monospace;
        font-size: 12px;
        padding: 8px;
        overflow-y: auto;
        border-radius: 10px;
        z-index: 50;
        text-align: center;
        `;

        wrapper.appendChild(box);

        // Create toggle button
        const toggleBtnBattleLog = document.createElement('button');
        toggleBtnBattleLog.id = 'BattleLogToggle';
        toggleBtnBattleLog.textContent = 'Battle Log';
        toggleBtnBattleLog.style.cssText = `
        font-size: 12px;
        padding: 4px 8px;
        margin-bottom: 4px;
        cursor: pointer;
        `;

        const closeBtn1 = document.createElement('button');
        closeBtn1.textContent = '✖';
        closeBtn1.style.cssText = `
        position: sticky;
        top: -3px;
        float: right;
        font-size: 12px;
        cursor: pointer;
        z-index: 100;
        `;

        closeBtn1.onclick = () => {
            box.style.display = 'none';      // hide the box
            toggleBtnBattleLog.style.display = 'block'; // show the toggle button again
            localStorage.setItem('battleLogVisible', 'hidden')

        }

        wrapper.appendChild(toggleBtnBattleLog);
        box.prepend(closeBtn1);

         // Load saved state from localStorage
        const savedState = localStorage.getItem('battleLogVisible');
        if (savedState === 'hidden') {
            box.style.display = 'none';
            toggleBtnBattleLog.style.display = 'block';
        } else {
            box.style.display = 'block';
            toggleBtnBattleLog.style.display = 'none';
        }

        toggleBtnBattleLog.onclick = () => {
            box.style.display = 'block';
            toggleBtnBattleLog.style.display = 'none';
            localStorage.setItem('battleLogVisible', 'visible');
        };
    }


    function displayLine(text, color = null, html = false) {
        const box = document.getElementById("my-battle-log");
        if (!box) return;

        const div = document.createElement("div");

        if (html) {
            div.innerHTML = text; // render HTML
        } else {
            div.textContent = text; // plain text
        }

        if (color) div.style.color = color;

        box.appendChild(div);
        box.scrollTop = box.scrollHeight;
    }

    waitForBattleScriptStartLine();

    /////////////////////////////////////////////////
    //////////////Music and SFX Volume Sliders////////
    ////////////////////////////////////////////////

    (function() {
        'use strict';
        const uw = unsafeWindow;

        // default volume values
        uw.__musicVolume = uw.__musicVolume || 0.0;
        uw.__sfxVolume = uw.__sfxVolume || 1.0;

        // --- LIVE MUSIC VOLUME PATCH ---
        (function() {
            // --- Step 1: live volume updater ---
            function updateMusicVolume(v) {
                uw.__musicVolume = v;

                if (uw.prevPlayingSong) uw.prevPlayingSong.volume = v;
                if (uw.playOnceSong) uw.playOnceSong.volume = v;

                if (uw.musicResources) {
                    uw.musicResources.forEach(res => {
                        if (res.audio) res.audio.volume = v;
                    });
                }
            }

            // --- Patch playMusic ---
            const originalPlayMusic = uw.playMusic;
            uw.playMusic = function(key) {
                const audio = uw.musicResourceByKey(key) || (key.includes("/") ? uw.musicResources.push(new uw.ResourceMusic(key,key)) && uw.musicResourceByKey(key) : null);
                if (!audio) return;

                if (uw.prevPlayingSong) uw.prevPlayingSong.pause();
                if (uw.playOnceSong) uw.playOnceSong.pause();

                if (!audio.audio) {
                    audio.audio = new Audio();
                    audio.audio.src = audio.src;
                }

                audio.audio.loop = true;
                audio.audio.volume = uw.__musicVolume;
                audio.audio.play().catch(err => { if (err.name !== "AbortError") console.warn(err); });

                uw.prevPlayingSong = audio.audio;
                uw.prevPlaying = key;
            };

            // --- Patch playMusicOnce ---
            const originalPlayMusicOnce = uw.playMusicOnce;
            uw.playMusicOnce = function(key) {
                const audio = uw.musicResourceByKey(key) || (key.includes("/") ? uw.musicResources.push(new uw.ResourceMusic(key,key)) && uw.musicResourceByKey(key) : null);
                if (!audio) return;

                if (uw.prevPlayingSong) uw.prevPlayingSong.pause();
                if (uw.playOnceSong) uw.playOnceSong.pause();

                if (!audio.audio) {
                    audio.audio = new Audio();
                    audio.audio.src = audio.src;
                }

                audio.audio.loop = false;
                // --- final tweak: restore looping music with live volume ---
                audio.audio.addEventListener('ended', () => {
                    if (uw.prevPlayingSong) {
                        uw.prevPlayingSong.volume = uw.__musicVolume;
                        uw.restoreLastSong();
                    }
                });
                audio.audio.currentTime = 0;
                audio.audio.volume = uw.__musicVolume;
                audio.audio.play();

                uw.playOnceSong = audio.audio;
            };

            // --- Step 2: apply current slider volume immediately ---
            updateMusicVolume(uw.__musicVolume);

            // Now your slider can call:
            // slider.oninput = (v) => updateMusicVolume(v);
        })();

        function injectAudioSliders() {
            // grab the existing wrapper for monster/battle logs
            let wrapper = document.getElementById("UtilityBoxesWrapper");
            if (!wrapper) return; // safety

            // prevent duplicate
            if (document.getElementById("audio-sliders-box")) return;

            // create slider container box
            const audioSlidersBox = document.createElement("div");
            audioSlidersBox.id = "audio-sliders-box";
            audioSlidersBox.style.cssText = `
            width: 120px;
            height: 170px;
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: center;
            background: rgba(0,0,0,0.85);
            color: #eee;
            border-radius: 10px;
            padding: 28px 8px 8px 8px;
            gap: 12px;
            font-family: sans-serif;
            font-size: 12px;
            position: relative;
        `;

            // --- Close button ---
            const closeBtn = document.createElement("button");
            closeBtn.textContent = "✖";
            closeBtn.style.cssText = `
            position: absolute;
            top: 4px;
            right: 4px;
            font-size: 12px;
            cursor: pointer;
        `;
            closeBtn.onclick = () => {
                audioSlidersBox.style.display = "none";
                toggleBtn.style.display = "block";
                localStorage.setItem('audioSlidersVisible', 'hidden');
            };
            audioSlidersBox.prepend(closeBtn);

            // --- Toggle button ---
            const toggleBtn = document.createElement("button");
            toggleBtn.id = "AudioSlidersToggle";
            toggleBtn.textContent = "Audio Sliders";
            toggleBtn.style.cssText = `
            font-size: 12px;
            padding: 4px 8px;
            margin-bottom: 4px;
            cursor: pointer;
        `;
            toggleBtn.onclick = () => {
                audioSlidersBox.style.display = "flex";
                toggleBtn.style.display = "none";
                localStorage.setItem('audioSlidersVisible', 'visible');
            };
            wrapper.appendChild(toggleBtn);

            // --- Slider helper function ---
            function createVerticalSlider(labelText, storageKey, defaultValue, onInput) {
                const container = document.createElement("div");
                container.style.display = "flex";
                container.style.flexDirection = "column";
                container.style.alignItems = "center";
                container.style.gap = "6px";

                // --- Load saved state ---
                const saved = JSON.parse(localStorage.getItem(storageKey)) || {};
                let currentVolume = saved.volume ?? defaultValue;
                let isMuted = saved.muted ?? false;

                if (isMuted) currentVolume = 0;

                // --- Label ---
                const label = document.createElement("div");
                label.textContent = labelText;

                // --- Slider ---
                const slider = document.createElement("input");
                slider.type = "range";
                slider.min = 0;
                slider.max = 100;
                slider.value = currentVolume * 100;

                slider.style.width = "12px";
                slider.style.height = "110px";
                slider.style.writingMode = "bt-lr";
                slider.style.webkitAppearance = "slider-vertical";
                slider.style.appearance = "slider-vertical";

                // --- Mute button ---
                const muteBtn = document.createElement("button");
                muteBtn.style.cursor = "pointer";
                muteBtn.style.fontSize = "16px";
                muteBtn.style.border = "none";
                muteBtn.style.background = "transparent";

                let previousVolume = saved.volume ?? defaultValue;

                function saveState(volume, muted) {
                    localStorage.setItem(storageKey, JSON.stringify({
                        volume,
                        muted
                    }));
                }

                function applyVolume(volume) {
                    onInput(volume);
                    saveState(volume, isMuted);
                }

                function updateMuteUI() {
                    muteBtn.textContent = isMuted ? "🔇" : "🔊";
                }

                // --- Initial state ---
                updateMuteUI();
                applyVolume(currentVolume);

                // --- Slider input ---
                slider.addEventListener("input", () => {
                    const value = slider.value / 100;
                    previousVolume = value;
                    isMuted = value === 0;
                    updateMuteUI();
                    applyVolume(value);
                });

                // --- Mute toggle ---
                muteBtn.addEventListener("click", () => {
                    if (!isMuted) {
                        previousVolume = slider.value / 100;
                        slider.value = 0;
                        isMuted = true;
                        applyVolume(0);
                    } else {
                        slider.value = previousVolume * 100;
                        isMuted = false;
                        applyVolume(previousVolume);
                    }
                    updateMuteUI();
                });

                container.appendChild(label);
                container.appendChild(slider);
                container.appendChild(muteBtn);

                return container;
            }

            // --- Music slider ---
            const musicSlider = createVerticalSlider(
                "Music",
                "musicSettings",
                1,
                (v) => {
                    uw.__musicVolume = v;

                    if (uw.prevPlayingSong) uw.prevPlayingSong.volume = v;
                    if (uw.playOnceSong) uw.playOnceSong.volume = v;

                    // Optional: also set default volume on all preloaded audio objects
                    if (uw.musicResources) {
                        uw.musicResources.forEach(res => {
                            if (res.audio) res.audio.volume = v;
                        });
                    }
                }
            );

            // --- SFX slider ---
            const sfxSlider = createVerticalSlider(
                "SFX",
                "sfxSettings",
                1,
                (v) => {
                    uw.__sfxVolume = v;
                    if (uw.effectResources) {
                        uw.effectResources.forEach(res => {
                            if (res.audio) res.audio.volume = v;
                        });
                    }
                }
            );

            // append sliders to box
            audioSlidersBox.appendChild(musicSlider);
            audioSlidersBox.appendChild(sfxSlider);

            // append the box to wrapper (side by side with monster & battle log)
            wrapper.appendChild(audioSlidersBox);

            // --- Load saved visibility ---
            const savedState = localStorage.getItem('audioSlidersVisible');
            if (savedState === 'hidden') {
                audioSlidersBox.style.display = "none";
                toggleBtn.style.display = "block";
            } else {
                audioSlidersBox.style.display = "flex";
                toggleBtn.style.display = "none";
            }

            // --- Initialize volumes ---
            if (uw.prevPlayingSong) uw.prevPlayingSong.volume = uw.__musicVolume;
            if (uw.playOnceSong) uw.playOnceSong.volume = uw.__musicVolume;
            if (uw.effectResources) uw.effectResources.forEach(res => { if (res.audio) res.audio.volume = uw.__sfxVolume; });
        }

        // delay until wrapper exists
        const wrapperCheck = setInterval(() => {
            if (document.getElementById("UtilityBoxesWrapper")) {
                clearInterval(wrapperCheck);
                injectAudioSliders();
            }
        }, 300);
    })();

    ////////////////////////////////////////////////////////////////
    ///Adjust position of player numbers, active today, toggle music buttons/////
    ////////////////////////////////////////////////////////////////

    //Make toggle music button go to the back
    const btn = document.getElementById('btnPlace');
    if (btn) {
        btn.style.position = 'relative';
        btn.style.zIndex = '0';
    }

    const panels = document.querySelectorAll('.mws-panel-content');

    // Change the second panel with mws-panel-content
    const targetPanel = panels[1];

    if (targetPanel) {
        targetPanel.style.position = 'relative';
        targetPanel.style.top = '250px';
        targetPanel.style.maxWidth = '400px';
        targetPanel.style.margin = '0 auto';
    }

    ///Make more space below game screen or Container
    const container = document.getElementById('mws-container');

    if (container) {
        container.style.paddingBottom = '250px';
    }

    // Adding buttons and functionality
    var html_location = '<div id="Fixes"></div>';
    $("#mws-container").prepend(html_location);

   $('#Fixes').append(`
    <button id="btnFixBattle" class="mws-button green small">Fix Battle</button>
    &nbsp;&nbsp;
    <button id="btnFixOption" class="mws-button green small">Fix Menu</button>
    &nbsp;&nbsp;
    <button id="btnDiscord" class="mws-button red">MRO Discord</button>
    &nbsp;&nbsp;
    `);

    $("#btnFixBattle").click(function() {
        loadBattle();
    });

    $("#btnFixOption").click(function() {
        loadUtility();
    });

    $("#btnDiscord").click(function() {
        window.open('https://discord.gg/R4KwbctmxW', '_blank');
    });

    var html_locationz = '<div id="Fixesz"></div>';
    $("#mws-container").prepend(html_locationz);

    $('#Fixesz').append(`
    <button id="btnReport" class="mws-button red">Player Report</button>
    &nbsp;&nbsp;
    <button id="btnGuide" class="mws-button blue">Guides</button>
    &nbsp;&nbsp;
    <button id="btnResetCounter" class="mws-button orange">Reset Encounter Counters</button>
    &nbsp;&nbsp;
    `);

    $("#btnReport").click(function() {
        window.open('https://discord.com/channels/925285899158294548/1021525416755859486', '_blank');
    });

    $("#btnGuide").click(function() {
        window.open('https://pokemongodguides.wixsite.com/pokemonlegendscl/forum/guides', '_blank');
    });

    $("#btnResetCounter").click(function() {
    // Remove only the counts from localStorage
    localStorage.removeItem('E_count');
    localStorage.removeItem('S_count');
    localStorage.removeItem('N_count');
    localStorage.removeItem('goldCount');
    localStorage.removeItem('metalCount');
    localStorage.removeItem('ghostCount');
    localStorage.removeItem('darkCount');
    location.reload();
    });

})();

var html_locationa = '<br><div class="" id = "">								<div class="mws-panel-body">							<span class=""></span>						</div>						<div class="" >	<div class="" id = "">	</div>														</div>					</div>';
$("#mws-container").prepend(html_locationa);