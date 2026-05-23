// =========================================================
// RAFTAR CUSTOM MODAL DIALOGS (ALERT & CONFIRM) UTILITY
// =========================================================

/**
 * Displays a premium custom Alert dialog.
 * @param {string} title Header text of the modal
 * @param {string} message Description message text
 * @param {string} iconType 'info' | 'success' | 'warning' | 'error'
 * @param {function} onClose Callback function executed when OK is clicked
 */
function showCustomAlert(title, message, iconType = 'info', onClose = null) {
    const modal = document.getElementById('custom-alert-modal');
    if (!modal) return;

    // Resolve icons
    const iconContainer = document.getElementById('custom-alert-icon');
    if (iconContainer) {
        if (iconType === 'success') {
            iconContainer.innerHTML = '<i class="ph ph-check-circle" style="color: var(--success); font-size: 3.5rem;"></i>';
        } else if (iconType === 'error') {
            iconContainer.innerHTML = '<i class="ph ph-warning-circle" style="color: var(--danger); font-size: 3.5rem;"></i>';
        } else if (iconType === 'warning') {
            iconContainer.innerHTML = '<i class="ph ph-warning" style="color: var(--warning); font-size: 3.5rem;"></i>';
        } else {
            iconContainer.innerHTML = '<i class="ph ph-info" style="color: var(--primary); font-size: 3.5rem;"></i>';
        }
    }

    document.getElementById('custom-alert-title').innerText = title;
    document.getElementById('custom-alert-message').innerText = message;
    
    // Hide cancel button
    const btnCancel = document.getElementById('custom-alert-btn-cancel');
    if (btnCancel) btnCancel.style.display = 'none';

    // Set OK action handler
    const btnOk = document.getElementById('custom-alert-btn-ok');
    btnOk.onclick = () => {
        // Animate modal exit
        gsap.to(modal.querySelector('.modal-content'), {
            scale: 0.9,
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                modal.classList.remove('modal-active');
                if (onClose) onClose();
            }
        });
    };

    modal.classList.add('modal-active');
    
    // Animate modal entrance
    gsap.fromTo(modal.querySelector('.modal-content'), 
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out' }
    );
}

/**
 * Displays a premium custom Confirm dialog.
 * @param {string} title Header text of the modal
 * @param {string} message Query description text
 * @param {function} onConfirm Callback function executed when OK/Yes is clicked
 * @param {function} onCancel Callback function executed when Cancel is clicked
 */
function showCustomConfirm(title, message, onConfirm, onCancel = null) {
    const modal = document.getElementById('custom-alert-modal');
    if (!modal) return;

    // Set icon
    const iconContainer = document.getElementById('custom-alert-icon');
    if (iconContainer) {
        iconContainer.innerHTML = '<i class="ph ph-question" style="color: var(--warning); font-size: 3.5rem;"></i>';
    }

    document.getElementById('custom-alert-title').innerText = title;
    document.getElementById('custom-alert-message').innerText = message;
    
    // Show cancel button
    const btnCancel = document.getElementById('custom-alert-btn-cancel');
    if (btnCancel) {
        btnCancel.style.display = 'inline-flex';
        btnCancel.onclick = () => {
            gsap.to(modal.querySelector('.modal-content'), {
                scale: 0.9,
                opacity: 0,
                duration: 0.2,
                onComplete: () => {
                    modal.classList.remove('modal-active');
                    if (onCancel) onCancel();
                }
            });
        };
    }

    // Set OK action handler
    const btnOk = document.getElementById('custom-alert-btn-ok');
    btnOk.onclick = () => {
        gsap.to(modal.querySelector('.modal-content'), {
            scale: 0.9,
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                modal.classList.remove('modal-active');
                if (onConfirm) onConfirm();
            }
        });
    };

    modal.classList.add('modal-active');
    
    // Animate modal entrance
    gsap.fromTo(modal.querySelector('.modal-content'), 
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out' }
    );
}

// Bind to window context
window.showCustomAlert = showCustomAlert;
window.showCustomConfirm = showCustomConfirm;
