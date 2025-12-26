// AI Chatbot Widget
// This script injects the floating button and modal into any page it's imported to.

// ★ IMPORTANT: Paste your Chatbot Web App URL here!
const CHATBOT_URL = "https://script.google.com/macros/s/AKfycbwGdyGaT3G1Pb78w1LzXS5bsi4PX59f11kDu4CTbIUUt6pvciPda66SdrHcIZ7Rt5lQ/exec";

const styles = `
    .ai-bot-trigger {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 70px;
        height: 70px;
        background: #ef4444; /* Red color from reference */
        border-radius: 50%;
        box-shadow: 0 10px 25px rgba(239, 68, 68, 0.4);
        cursor: pointer;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        border: 4px solid white;
    }

    .ai-bot-trigger:hover {
        transform: scale(1.1) translateY(-5px);
    }

    .ai-bot-icon {
        font-size: 32px;
        line-height: 1;
        margin-bottom: 2px;
    }

    .ai-bot-label {
        color: white;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: -0.5px;
    }

    .ai-bot-modal {
        position: fixed;
        bottom: 110px;
        right: 30px;
        width: 380px;
        height: 600px;
        max-height: 80vh; /* Responsive height */
        background: white;
        border-radius: 20px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.2);
        z-index: 9998;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
        transform: translateY(20px) scale(0.95);
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        display: flex;
        flex-direction: column;
    }

    .ai-bot-modal.active {
        opacity: 1;
        pointer-events: all;
        transform: translateY(0) scale(1);
    }

    .ai-bot-header {
        background: #7c3aed; /* Purple header */
        padding: 15px 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: white;
    }

    .ai-bot-close {
        cursor: pointer;
        padding: 5px;
        opacity: 0.8;
        font-size: 20px;
    }
    
    .ai-bot-close:hover { opacity: 1; }

    @media (max-width: 480px) {
        .ai-bot-modal {
            width: 100%;
            height: 100%;
            bottom: 0;
            right: 0;
            border-radius: 0;
        }
        .ai-bot-trigger {
            bottom: 20px;
            right: 20px;
            width: 60px;
            height: 60px;
        }
    }
`;

function initChatbot() {
    // 1. Inject Styles
    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    // 2. Create HTML Elements
    const container = document.createElement("div");
    container.innerHTML = `
        <!-- Floating Button -->
        <div class="ai-bot-trigger" id="aiBotTrigger">
            <div class="ai-bot-icon">🤖</div>
            <div class="ai-bot-label">상담봇</div>
        </div>

        <!-- Chat Modal -->
        <div class="ai-bot-modal" id="aiBotModal">
            <div class="ai-bot-header">
                <div style="font-weight: 700;">부동산 전문 AI 상담</div>
                <div class="ai-bot-close" id="aiBotClose">&times;</div>
            </div>
            <iframe id="aiBotFrame" src="" style="width: 100%; height: 100%; border: none; background: #f8fafc;"></iframe>
        </div>
    `;
    document.body.appendChild(container);

    // 3. Logic
    const trigger = document.getElementById('aiBotTrigger');
    const modal = document.getElementById('aiBotModal');
    const close = document.getElementById('aiBotClose');
    const frame = document.getElementById('aiBotFrame');
    let isFirstLoad = true;

    trigger.addEventListener('click', () => {
        const isActive = modal.classList.toggle('active');

        if (isActive && isFirstLoad) {
            // Load URL only on first open to save resources
            if (CHATBOT_URL.startsWith("http")) {
                frame.src = CHATBOT_URL;
            } else {
                // Fallback for demo if URL not set
                frame.srcdoc = `
                    <div style="display:flex; justify-content:center; align-items:center; height:100%; font-family:sans-serif; text-align:center; padding:20px;">
                        <div>
                            <h3 style="color:#7c3aed;">URL 설정 필요</h3>
                            <p style="font-size:0.9rem; color:#64748b;">
                                chatbot.js 파일에서<br>CHATBOT_URL 변수를 수정해주세요.
                            </p>
                        </div>
                    </div>
                `;
            }
            isFirstLoad = false;
        }
    });

    close.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
} else {
    initChatbot();
}
