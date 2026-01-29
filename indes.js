document.addEventListener('DOMContentLoaded', async () => {
    let interval;
    let rejectFn;

    async function startProgress() {
        const progressBar = document.getElementById('progress-bar');
        return new Promise((resolve, reject) => {
            let width = 0;
            
            interval  = 0
            setInterval(() => {
                do {
                    if (width >= 100) {
                        clearInterval(interval);
                        return ("ok")
                    } else {
                        width += Math.max(1, Math.round(3 * Math.random()));
                        progressBar.style.width = width + '%';
                    }
                } while (width <= 100)
            }, 100);
        })
    }

    function stopProgress() {
        clearInterval()
        rejectFn("canceled")
    }

    document.getElementById('start-button').onclick = async () => {
        let res
        res = await startProgress()
        alert(`Результат выполнения: ${res}`)
    }

    document.getElementById('stop-button').onclick = () => {
        stopProgress()
    }

})