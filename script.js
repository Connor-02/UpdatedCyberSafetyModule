// Email Database with Enhanced Content
let emails = [
    /* ✅ BEGINNER MODE */
    {
        sender: "no-reply@apex-solutions.com",
        actualDomain: "no-reply@apex-solutions-alerts.com",
        subject: "Action Needed: Update Security Preferences",
        body: "We've improved our security settings. Please update your preferences here: https://apex-solutions-alerts.com/security-update",
        isScam: true,
        difficulty: "easy",
        reason: "The email appears official, but the domain apex-solutions-alerts.com is not the real company domain.",
        redFlags: ["Spoofed domain", "Suspicious link"],
        hints: ["Check the domain name carefully", "Look for extra words in the URL"],
        learningPoints: ["Always verify the sender's domain", "Hover over links before clicking"]
    },
    {
        sender: "events@apex-solutions.com",
        actualDomain: "events@apex-solutions.com",
        subject: "New Holiday Schedule Released",
        body: "The 2025 holiday schedule is attached as a PDF for your reference.",
        isScam: false,
        difficulty: "easy",
        reason: "A legitimate internal announcement with no suspicious requests.",
        redFlags: [],
        hints: ["This is a routine company announcement", "No urgent action required"],
        learningPoints: ["Legitimate emails often have routine content", "No pressure tactics used"]
    },
    {
        sender: "it-support@apex-solutions.com",
        actualDomain: "it-support@apexsolutions.com",
        subject: "Password Rotation Notice",
        body: "Your password is due for rotation. Reset here: https://apexsolutions.com-passwordreset.info",
        isScam: true,
        difficulty: "easy",
        reason: "The domain is missing the hyphen and the reset link goes to a non‑company domain.",
        redFlags: ["Missing hyphen in domain", "Suspicious reset link"],
        hints: ["Check if the domain matches exactly", "Look for missing characters"],
        learningPoints: ["Scammers often use similar-looking domains", "Always verify password reset links"]
    },
    {
        sender: "newsletter@apex-solutions.com",
        actualDomain: "newsletter@apex-solutions.com",
        subject: "Monthly Updates",
        body: "Catch up on company news and upcoming projects. No action required.",
        isScam: false,
        difficulty: "easy",
        reason: "Internal newsletter from a verified domain.",
        redFlags: [],
        hints: ["This is informational content", "No action required"],
        learningPoints: ["Newsletters are typically safe", "Look for 'no action required' statements"]
    },
    {
        sender: "rewards@apex-solutions.com",
        actualDomain: "rewards@solutions-apex.com",
        subject: "Congratulations! You've Earned a Gift",
        body: "Claim your reward here: https://solutions-apex.com/redeem",
        isScam: true,
        difficulty: "easy",
        reason: "The root domain is solutions-apex.com, not apex-solutions.com.",
        redFlags: ["Reversed domain name", "Too good to be true offer"],
        hints: ["Check the domain order", "Be suspicious of unexpected rewards"],
        learningPoints: ["Scammers reverse domain names", "Unexpected rewards are often scams"]
    },

    /* 🟡 INTERMEDIATE MODE */
    {
        sender: "hr-portal@apex-solutions.com",
        actualDomain: "hr-portal@apex-solutions.com",
        subject: "Update Your Payroll Information",
        body: "Our records show your payroll details need verification. Submit them via this secure form: https://apex-solutions.com.payroll-verify.net",
        isScam: true,
        difficulty: "medium",
        reason: "The link pretends to be part of the company but is actually under payroll-verify.net.",
        redFlags: ["Subdomain deception", "Requests sensitive information"],
        hints: ["Check what comes after the dot", "Be careful with payroll requests"],
        learningPoints: ["Scammers use subdomain tricks", "Never share payroll info via email"]
    },
    {
        sender: "internal-survey@apex-solutions.com",
        actualDomain: "internal-survey@apex-solutions.com",
        subject: "Quarterly Engagement Survey",
        body: "We value your input. Complete the official survey here: https://apex-solutions.com/hr/survey2025",
        isScam: false,
        difficulty: "medium",
        reason: "Legitimate internal survey from the correct domain with a valid HTTPS link.",
        redFlags: [],
        hints: ["This is a routine company survey", "The link structure looks correct"],
        learningPoints: ["Company surveys are common", "Check link structure carefully"]
    },
    {
        sender: "payroll@apex-solutions.com",
        actualDomain: "payroll@apex-payments.com",
        subject: "Bank Details Confirmation",
        body: "Please reply with your account number and BSB to confirm payment.",
        isScam: true,
        difficulty: "medium",
        reason: "Requests sensitive info directly in the reply, which a legitimate payroll team would never do.",
        redFlags: ["Requests sensitive info via email", "Suspicious domain"],
        hints: ["Legitimate companies don't ask for bank details via email", "Check the domain carefully"],
        learningPoints: ["Never share bank details via email", "Use secure portals for sensitive info"]
    },
    {
        sender: "ceo.office@apex-solutions.com",
        actualDomain: "ceo.office@apex-solutions-support.com",
        subject: "Immediate Action Required – Wire Transfer",
        body: "We're closing a deal. I need you to process a wire transfer in the next hour. Reply when ready.",
        isScam: true,
        difficulty: "medium",
        reason: "Uses urgency and authority impersonation. No link is present but still a scam.",
        redFlags: ["Urgency tactics", "Authority impersonation", "Wire transfer request"],
        hints: ["CEOs don't typically request wire transfers via email", "Beware of urgency"],
        learningPoints: ["Authority figures don't request money via email", "Urgency is a red flag"]
    },
    {
        sender: "benefits@apex-solutions.com",
        actualDomain: "benefits@apex-solutions.com",
        subject: "New Insurance Options Available",
        body: "See the updated plan details: https://apex-solutions.com/benefits/2025",
        isScam: false,
        difficulty: "medium",
        reason: "Legitimate HR email from the correct domain.",
        redFlags: [],
        hints: ["This is routine HR communication", "The link looks legitimate"],
        learningPoints: ["HR communications are typically safe", "Check for proper domain structure"]
    },

    /* 🔴 EXPERT MODE */
    {
        sender: "finance@apex-solutions.com",
        actualDomain: "finance@аpex-solutions.com",
        subject: "Q2 Reconciliation Required",
        body: "Our auditors need confirmation. Upload documents securely: https://аpex-solutions.com.auditing-portal.net",
        isScam: true,
        difficulty: "hard",
        reason: "Uses a Cyrillic 'a' and a misleading secure upload link.",
        redFlags: ["Cyrillic character substitution", "Suspicious upload link"],
        hints: ["Look very carefully at the characters", "Check for non-Latin characters"],
        learningPoints: ["Scammers use similar-looking characters", "International characters can be deceptive"]
    },
    {
        sender: "legal@apex-solutions.com",
        actualDomain: "legal@apex-solutions.com",
        subject: "Updated Contract Template",
        body: "Download the updated template: https://apex-solutions.com/resources/contracts",
        isScam: false,
        difficulty: "hard",
        reason: "Legitimate internal resource link from the correct domain.",
        redFlags: [],
        hints: ["This is a routine legal document", "The link structure is correct"],
        learningPoints: ["Legal documents can be legitimate", "Check link structure carefully"]
    },
    {
        sender: "audit-team@apex-solutions.com",
        actualDomain: "audit-team@apex-solutions.info",
        subject: "Important Financial Records",
        body: "See attached financial_report.xlsm and enable macros to view details.",
        isScam: true,
        difficulty: "hard",
        reason: "Attachment requires enabling macros, which is a common malware tactic.",
        redFlags: ["Suspicious attachment", "Requests to enable macros"],
        hints: ["Be very careful with attachments", "Macros can be dangerous"],
        learningPoints: ["Never enable macros from unknown sources", "Attachments can contain malware"]
    },
    {
        sender: "hr@apex-solutlons.com",
        actualDomain: "hr@apex-solutlons.com",
        subject: "Your Annual Leave Request",
        body: "We need your bank card details to process leave payments. Reply with your card number.",
        isScam: true,
        difficulty: "hard",
        reason: "Domain uses a lowercase L instead of i, and requests card details in reply.",
        redFlags: ["Character substitution", "Requests card details"],
        hints: ["Look for character substitutions", "HR doesn't need card details"],
        learningPoints: ["Scammers substitute similar characters", "Never share card details via email"]
    },
    {
        sender: "support@apex-solutions.com",
        actualDomain: "support@apex-solutions.com.secure-login-check.net",
        subject: "Security Portal Update",
        body: "Click here to confirm: https://apex-solutions.com.secure-login-check.net/confirm",
        isScam: true,
        difficulty: "hard",
        reason: "Link visually appears safe but actually goes to secure-login-check.net.",
        redFlags: ["Subdomain deception", "Suspicious confirmation link"],
        hints: ["Check what comes after the company domain", "Look for extra domains"],
        learningPoints: ["Scammers use complex subdomain tricks", "Always verify the final destination"]
    }
];

// Game State Variables
let gameState = {
    filteredEmails: [],
    currentEmail: null,
    score: 0,
    totalAnswered: 0,
    startTime: null,
    timer: null,
    stats: {
        safeCorrect: 0,
        scamCorrect: 0,
        missedScams: 0,
        falseAlarms: 0
    },
    currentDifficulty: 'easy',
    hintsUsed: 0,
    selectedEmailIndex: -1
};

// DOM Elements
const elements = {
    welcomeScreen: document.getElementById('welcomeScreen'),
    gameContainer: document.getElementById('gameContainer'),
    summaryScreen: document.getElementById('summaryScreen'),
    emailList: document.getElementById('emailList'),
    emailContent: document.getElementById('emailContent'),
    actions: document.getElementById('actions'),
    feedbackSection: document.getElementById('feedbackSection'),
    feedback: document.getElementById('feedback'),
    reason: document.getElementById('reason'),
    learningTips: document.getElementById('learningTips'),
    scoreValue: document.getElementById('scoreValue'),
    accuracyValue: document.getElementById('accuracyValue'),
    timerValue: document.getElementById('timerValue'),
    emailsRemaining: document.getElementById('emailsRemaining'),
    startGameBtn: document.getElementById('startGameBtn'),
    hintBtn: document.getElementById('hintBtn'),
    learnBtn: document.getElementById('learnBtn'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    modalClose: document.getElementById('modalClose'),
    tooltipContainer: document.getElementById('tooltipContainer'),
    currentTime: document.getElementById('currentTime')
};

// Learning Center Content
const learningContent = {
    phishingTactics: {
        title: "Common Phishing Tactics",
        content: `
            <h4><i class="fas fa-exclamation-triangle"></i> Urgency Tactics</h4>
            <p>Scammers create false urgency to pressure you into acting quickly without thinking.</p>
            
            <h4><i class="fas fa-user-secret"></i> Authority Impersonation</h4>
            <p>They pretend to be from management, IT, or other authority figures to gain trust.</p>
            
            <h4><i class="fas fa-link"></i> Suspicious Links</h4>
            <p>Links that look legitimate but redirect to malicious sites or use similar-looking domains.</p>
            
            <h4><i class="fas fa-paperclip"></i> Malicious Attachments</h4>
            <p>Files that contain malware, especially those requiring you to enable macros.</p>
            
            <h4><i class="fas fa-gift"></i> Too Good to Be True</h4>
            <p>Unexpected rewards, prizes, or offers that seem too generous.</p>
        `
    },
    redFlags: {
        title: "Email Red Flags",
        content: `
            <h4><i class="fas fa-envelope"></i> Sender Red Flags</h4>
            <ul>
                <li>Slightly misspelled company domains</li>
                <li>Extra words or characters in the domain</li>
                <li>Reversed or altered domain names</li>
                <li>Non-Latin characters (Cyrillic, etc.)</li>
            </ul>
            
            <h4><i class="fas fa-clock"></i> Content Red Flags</h4>
            <ul>
                <li>Urgent requests for immediate action</li>
                <li>Requests for sensitive information</li>
                <li>Unusual payment or transfer requests</li>
                <li>Threats or consequences for not acting</li>
                <li>Poor grammar or spelling</li>
            </ul>
            
            <h4><i class="fas fa-link"></i> Link Red Flags</h4>
            <ul>
                <li>Hover reveals different URL than displayed</li>
                <li>Subdomain tricks (company.com.malicious.com)</li>
                <li>Shortened URLs</li>
                <li>HTTP instead of HTTPS</li>
            </ul>
        `
    },
    bestPractices: {
        title: "Security Best Practices",
        content: `
            <h4><i class="fas fa-shield-alt"></i> General Guidelines</h4>
            <ul>
                <li>Always verify the sender's email address</li>
                <li>Hover over links before clicking</li>
                <li>Never share passwords or sensitive data via email</li>
                <li>Be suspicious of urgent requests</li>
                <li>Use company-approved channels for sensitive operations</li>
            </ul>
            
            <h4><i class="fas fa-check-circle"></i> Safe Practices</h4>
            <ul>
                <li>Contact the sender directly if unsure</li>
                <li>Use official company portals for sensitive tasks</li>
                <li>Report suspicious emails to IT security</li>
                <li>Keep security software updated</li>
                <li>Enable two-factor authentication</li>
            </ul>
        `
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
});

function initializeApp() {
    // Show welcome screen initially
    showScreen('welcome');
    
    // Initialize tooltip system
    setupTooltips();
    
    // Initialize draggable window
    setupDraggableWindow();
}

function setupEventListeners() {
    // Game controls
    elements.startGameBtn.addEventListener('click', startGame);
    elements.hintBtn.addEventListener('click', showHint);
    elements.learnBtn.addEventListener('click', showLearningCenter);
    elements.modalClose.addEventListener('click', hideModal);
    
    // Action buttons
    const safeBtn = document.getElementById('safeBtn');
    const scamBtn = document.getElementById('scamBtn');
    
    if (safeBtn) {
        safeBtn.addEventListener('click', () => checkAnswer(false));
    }
    if (scamBtn) {
        scamBtn.addEventListener('click', () => checkAnswer(true));
    }
    
    // Summary buttons
    document.getElementById('playAgainBtn').addEventListener('click', resetGame);
    document.getElementById('changeDifficultyBtn').addEventListener('click', () => showScreen('welcome'));
    
    // Modal overlay click to close
    elements.modalOverlay.addEventListener('click', function(e) {
        if (e.target === elements.modalOverlay) {
            hideModal();
        }
    });
}

function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
    elements.currentTime.textContent = `🕒 ${timeString}`;
}

function startGame() {
    const difficulty = document.querySelector('input[name="difficulty"]:checked').value;
    gameState.currentDifficulty = difficulty;
    gameState.filteredEmails = emails.filter(e => e.difficulty === difficulty);
    
    console.log('Starting game with difficulty:', difficulty);
    console.log('Filtered emails:', gameState.filteredEmails.length);
    
    if (gameState.filteredEmails.length === 0) {
        alert('No emails found for difficulty: ' + difficulty);
        return;
    }
    
    // Reset game state
    gameState.score = 0;
    gameState.totalAnswered = 0;
    gameState.startTime = new Date();
    gameState.stats = {
        safeCorrect: 0,
        scamCorrect: 0,
        missedScams: 0,
        falseAlarms: 0
    };
    gameState.hintsUsed = 0;
    gameState.selectedEmailIndex = -1;
    
    // Start timer
    startTimer();
    
    // Update UI
    updateStats();
    renderInbox();
    showScreen('game');
    
    // Clear any previous feedback
    clearFeedback();
    
    // Ensure action buttons are properly initialized
    const initSafeBtn = document.getElementById('safeBtn');
    const initScamBtn = document.getElementById('scamBtn');
    
    if (initSafeBtn) {
        initSafeBtn.disabled = false;
        initSafeBtn.style.pointerEvents = 'auto';
    }
    if (initScamBtn) {
        initScamBtn.disabled = false;
        initScamBtn.style.pointerEvents = 'auto';
    }
}

function startTimer() {
    if (gameState.timer) clearInterval(gameState.timer);
    
    gameState.timer = setInterval(() => {
        if (gameState.startTime) {
            const elapsed = Math.floor((new Date() - gameState.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            elements.timerValue.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }, 1000);
}

function renderInbox() {
    elements.emailList.innerHTML = '';
    
    gameState.filteredEmails.forEach((email, index) => {
        const li = document.createElement('li');
        li.className = 'email-item';
        li.dataset.index = index;
        
        li.innerHTML = `
            <div class="email-sender">${email.sender}</div>
            <div class="email-subject">${email.subject}</div>
            <div class="email-preview">${email.body.slice(0, 80)}...</div>
        `;
        
        li.addEventListener('click', () => openEmail(index));
        elements.emailList.appendChild(li);
    });
    
    updateEmailsRemaining();
    
    // Auto-select the first email if no email is currently selected
    if (gameState.selectedEmailIndex === -1 && gameState.filteredEmails.length > 0) {
        openEmail(0);
    }
}

function openEmail(index) {
    console.log('Opening email at index:', index);
    gameState.currentEmail = gameState.filteredEmails[index];
    gameState.selectedEmailIndex = index;
    
    // Update selected state
    document.querySelectorAll('.email-item').forEach(item => item.classList.remove('selected'));
    const selectedItem = document.querySelector(`[data-index="${index}"]`);
    if (selectedItem) {
        selectedItem.classList.add('selected');
    }
    
    // Generate random time for email
    const hours = Math.floor(Math.random() * 12) + 1;
    const minutes = Math.floor(Math.random() * 60);
    const ampm = Math.random() > 0.5 ? 'AM' : 'PM';
    document.getElementById('emailTime').textContent = `${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    
    // Display email content
    elements.emailContent.innerHTML = `
        <div class="email-detail">
            <div class="email-header">
                <strong>From:</strong> 
                <span class="sender-tooltip" title="Actual domain: ${gameState.currentEmail.actualDomain}">
                    ${gameState.currentEmail.sender}
                </span>
            </div>
            <div class="email-header">
                <strong>Subject:</strong> ${gameState.currentEmail.subject}
            </div>
            <div class="email-body">
                ${gameState.currentEmail.body}
            </div>
        </div>
        
        <!-- Action Buttons -->
        <div class="action-buttons" id="actions" style="display:flex;">
            <button id="safeBtn" class="action-btn safe-btn">
                <i class="fas fa-check-circle"></i>
                <span>Safe Email</span>
            </button>
            <button id="scamBtn" class="action-btn scam-btn">
                <i class="fas fa-exclamation-triangle"></i>
                <span>Scam Email</span>
            </button>
        </div>
    `;
    
    // Re-attach event listeners to the new buttons
    const newSafeBtn = document.getElementById('safeBtn');
    const newScamBtn = document.getElementById('scamBtn');
    
    if (newSafeBtn) {
        newSafeBtn.addEventListener('click', () => checkAnswer(false));
        newSafeBtn.disabled = false;
        newSafeBtn.style.pointerEvents = 'auto';
    }
    if (newScamBtn) {
        newScamBtn.addEventListener('click', () => checkAnswer(true));
        newScamBtn.disabled = false;
        newScamBtn.style.pointerEvents = 'auto';
    }
    
    // Clear previous feedback
    clearFeedback();
    
    // Re-enable buttons
    const currentSafeBtn = document.getElementById('safeBtn');
    const currentScamBtn = document.getElementById('scamBtn');
    
    if (currentSafeBtn) {
        currentSafeBtn.disabled = false;
        currentSafeBtn.style.pointerEvents = 'auto';
    }
    if (currentScamBtn) {
        currentScamBtn.disabled = false;
        currentScamBtn.style.pointerEvents = 'auto';
    }
}

function checkAnswer(playerChoiceIsScam) {
    console.log('checkAnswer called with:', playerChoiceIsScam);
    console.log('Current email:', gameState.currentEmail);
    
    if (!gameState.currentEmail) {
        console.log('No current email selected');
        return;
    }
    
    // Disable buttons to prevent multiple selections
    document.getElementById('safeBtn').disabled = true;
    document.getElementById('scamBtn').disabled = true;
    
    const correct = gameState.currentEmail.isScam === playerChoiceIsScam;
    
    // Update statistics
    gameState.totalAnswered++;
    if (correct) {
        gameState.score++;
        if (gameState.currentEmail.isScam) {
            gameState.stats.scamCorrect++;
        } else {
            gameState.stats.safeCorrect++;
        }
    } else {
        if (gameState.currentEmail.isScam) {
            gameState.stats.missedScams++;
        } else {
            gameState.stats.falseAlarms++;
        }
    }
    
    // Show feedback
    showFeedback(correct);
    
    // Remove email from list
    gameState.filteredEmails.splice(gameState.selectedEmailIndex, 1);
    
    // Update UI
    updateStats();
    renderInbox();
    
    // Check if game is complete
    if (gameState.filteredEmails.length === 0) {
        setTimeout(endGame, 2000);
    }
}

function showFeedback(correct) {
    elements.feedbackSection.style.display = 'block';
    
    // Feedback message
    const feedbackClass = correct ? 'correct' : 'incorrect';
    const feedbackIcon = correct ? '✅' : '❌';
    const feedbackText = correct ? 'Correct!' : 'Incorrect!';
    
    elements.feedback.innerHTML = `${feedbackIcon} <span>${feedbackText}</span>`;
    elements.feedback.className = `feedback-content ${feedbackClass}`;
    
    // Reason
    if (gameState.currentEmail.reason) {
        elements.reason.innerHTML = `
            <strong>Why this is ${gameState.currentEmail.isScam ? 'a scam' : 'safe'}:</strong><br>
            ${gameState.currentEmail.reason}
        `;
    }
    
    // Learning tips
    if (gameState.currentEmail.learningPoints && gameState.currentEmail.learningPoints.length > 0) {
        elements.learningTips.innerHTML = `
            <strong>Learning Points:</strong>
            <ul>
                ${gameState.currentEmail.learningPoints.map(point => `<li>${point}</li>`).join('')}
            </ul>
        `;
    }
}

function clearFeedback() {
    elements.feedbackSection.style.display = 'none';
    elements.feedback.textContent = '';
    elements.reason.textContent = '';
    elements.learningTips.textContent = '';
}

function showHint() {
    if (!gameState.currentEmail) {
        showModal('Hint', 'Please select an email first to get a hint.');
        return;
    }
    
    gameState.hintsUsed++;
    
    if (gameState.currentEmail.hints && gameState.currentEmail.hints.length > 0) {
        const hint = gameState.currentEmail.hints[Math.floor(Math.random() * gameState.currentEmail.hints.length)];
        showModal('Hint', `
            <div class="hint-content">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Hint:</strong> ${hint}</p>
            </div>
        `);
    } else {
        showModal('Hint', 'No hints available for this email.');
    }
}

function showLearningCenter() {
    const content = `
        <div class="learning-center">
            <div class="learning-section">
                <h4><i class="fas fa-graduation-cap"></i> Choose a Topic</h4>
                <div class="learning-topics">
                    <button onclick="showLearningTopic('phishingTactics')" class="learning-topic-btn">
                        <i class="fas fa-exclamation-triangle"></i>
                        Phishing Tactics
                    </button>
                    <button onclick="showLearningTopic('redFlags')" class="learning-topic-btn">
                        <i class="fas fa-flag"></i>
                        Red Flags
                    </button>
                    <button onclick="showLearningTopic('bestPractices')" class="learning-topic-btn">
                        <i class="fas fa-shield-alt"></i>
                        Best Practices
                    </button>
                </div>
            </div>
        </div>
    `;
    
    showModal('Learning Center', content);
}

function showLearningTopic(topic) {
    const content = learningContent[topic];
    if (content) {
        showModal(content.title, content.content);
    }
}

function showModal(title, content) {
    elements.modalTitle.textContent = title;
    elements.modalBody.innerHTML = content;
    elements.modalOverlay.style.display = 'flex';
}

function hideModal() {
    elements.modalOverlay.style.display = 'none';
}

function updateStats() {
    elements.scoreValue.textContent = gameState.score;
    
    const accuracy = gameState.totalAnswered > 0 ? Math.round((gameState.score / gameState.totalAnswered) * 100) : 0;
    elements.accuracyValue.textContent = `${accuracy}%`;
    
    updateEmailsRemaining();
}

function updateEmailsRemaining() {
    elements.emailsRemaining.textContent = gameState.filteredEmails.length;
}

function endGame() {
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    
    // Calculate final statistics
    const finalTime = elements.timerValue.textContent;
    const accuracy = gameState.totalAnswered > 0 ? Math.round((gameState.score / gameState.totalAnswered) * 100) : 0;
    
    // Determine performance rating
    let performanceRating = 'Beginner';
    if (accuracy >= 90) performanceRating = 'Expert';
    else if (accuracy >= 75) performanceRating = 'Advanced';
    else if (accuracy >= 60) performanceRating = 'Intermediate';
    
    // Update summary screen
    document.getElementById('finalScore').textContent = `${gameState.score}/${gameState.totalAnswered}`;
    document.getElementById('finalAccuracy').textContent = `${accuracy}%`;
    document.getElementById('finalTime').textContent = finalTime;
    document.getElementById('performanceRating').textContent = performanceRating;
    
    // Update breakdown stats
    document.getElementById('safeCorrect').textContent = gameState.stats.safeCorrect;
    document.getElementById('scamCorrect').textContent = gameState.stats.scamCorrect;
    document.getElementById('missedScams').textContent = gameState.stats.missedScams;
    document.getElementById('falseAlarms').textContent = gameState.stats.falseAlarms;
    
    showScreen('summary');
}

function resetGame() {
    gameState.filteredEmails = [];
    gameState.currentEmail = null;
    gameState.score = 0;
    gameState.totalAnswered = 0;
    gameState.startTime = null;
    gameState.selectedEmailIndex = -1;
    
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    
    clearFeedback();
    showScreen('welcome');
}

function showScreen(screen) {
    // Hide all screens
    elements.welcomeScreen.style.display = 'none';
    elements.gameContainer.style.display = 'none';
    elements.summaryScreen.style.display = 'none';
    
    // Show requested screen
    switch (screen) {
        case 'welcome':
            elements.welcomeScreen.style.display = 'block';
            break;
        case 'game':
            elements.gameContainer.style.display = 'block';
            break;
        case 'summary':
            elements.summaryScreen.style.display = 'block';
            break;
    }
}

function setupTooltips() {
    document.addEventListener('mouseover', function(e) {
        if (e.target.classList.contains('sender-tooltip')) {
            const tooltip = elements.tooltipContainer;
            tooltip.textContent = e.target.title;
            tooltip.style.display = 'block';
            
            const rect = e.target.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.bottom + 5) + 'px';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.classList.contains('sender-tooltip')) {
            elements.tooltipContainer.style.display = 'none';
        }
    });
}

function setupDraggableWindow() {
    const windowEl = document.getElementById('emailWindow');
    const titleBar = document.getElementById('titleBar');
    let offsetX = 0, offsetY = 0, isDragging = false;
    
    titleBar.addEventListener('mousedown', e => {
        isDragging = true;
        offsetX = e.clientX - windowEl.offsetLeft;
        offsetY = e.clientY - windowEl.offsetTop;
        document.body.style.userSelect = 'none';
    });
    
    document.addEventListener('mousemove', e => {
        if (!isDragging) return;
        windowEl.style.left = (e.clientX - offsetX) + 'px';
        windowEl.style.top = (e.clientY - offsetY) + 'px';
        windowEl.style.transform = 'none';
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
        document.body.style.userSelect = 'auto';
    });
}

// Make learning topic function globally available
window.showLearningTopic = showLearningTopic;
