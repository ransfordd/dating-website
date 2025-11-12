// Emoji Picker Component

const EmojiPicker = {
    emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑', '🤠', '😈', '👿', '👹', '👺', '🤡', '💩', '👻', '💀', '☠️', '👽', '👾', '🤖', '🎃', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾'],
    
    container: null,
    input: null,
    isOpen: false,

    init: function(inputElement) {
        this.input = inputElement;
        this.createPicker();
    },

    createPicker: function() {
        if (this.container) return;

        const container = document.createElement('div');
        container.className = 'emoji-picker-container';
        container.innerHTML = `
            <div class="emoji-picker">
                <div class="emoji-picker-header">
                    <span>Emoji</span>
                    <button class="emoji-picker-close" aria-label="Close emoji picker">&times;</button>
                </div>
                <div class="emoji-grid" id="emojiGrid"></div>
            </div>
        `;
        document.body.appendChild(container);
        this.container = container;

        // Populate emojis
        const grid = document.getElementById('emojiGrid');
        this.emojis.forEach(emoji => {
            const btn = document.createElement('button');
            btn.className = 'emoji-item';
            btn.textContent = emoji;
            btn.setAttribute('aria-label', `Select emoji ${emoji}`);
            btn.addEventListener('click', () => this.insertEmoji(emoji));
            grid.appendChild(btn);
        });

        // Close button
        container.querySelector('.emoji-picker-close').addEventListener('click', () => this.close());

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target) && e.target !== this.input) {
                this.close();
            }
        });
    },

    toggle: function() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    },

    open: function() {
        if (!this.container) return;
        const inputRect = this.input.getBoundingClientRect();
        this.container.style.top = `${inputRect.top - 300}px`;
        this.container.style.left = `${inputRect.left}px`;
        this.container.classList.add('show');
        this.isOpen = true;
    },

    close: function() {
        if (!this.container) return;
        this.container.classList.remove('show');
        this.isOpen = false;
    },

    insertEmoji: function(emoji) {
        if (!this.input) return;
        const cursorPos = this.input.selectionStart;
        const textBefore = this.input.value.substring(0, cursorPos);
        const textAfter = this.input.value.substring(cursorPos);
        this.input.value = textBefore + emoji + textAfter;
        this.input.focus();
        this.input.setSelectionRange(cursorPos + emoji.length, cursorPos + emoji.length);
        this.close();
    }
};

