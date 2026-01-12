class SortingVisualizer {
    constructor(container, statusElement) {
        this.container = container;
        this.statusElement = statusElement;
        this.array = [];
        this.bars = [];
        this.speed = 300; // ms delay - Increased for better visualization
    }

    generateArray(size = 20) {
        this.array = [];
        this.container.innerHTML = '';
        for (let i = 0; i < size; i++) {
            const value = Math.floor(Math.random() * 100) + 5;
            this.array.push(value);
            const bar = document.createElement('div');
            bar.classList.add('bar');
            bar.style.height = `${value * 3}px`;

            const label = document.createElement('span');
            label.textContent = value;
            bar.appendChild(label);

            this.container.appendChild(bar);
        }
        this.bars = Array.from(this.container.children);
    }

    setArray(arr) {
        this.array = arr;
        this.container.innerHTML = '';
        for (let i = 0; i < arr.length; i++) {
            const value = arr[i];
            const bar = document.createElement('div');
            bar.classList.add('bar');
            bar.style.height = `${value * 3}px`;

            const label = document.createElement('span');
            label.textContent = value;
            bar.appendChild(label);

            this.container.appendChild(bar);
        }
        this.bars = Array.from(this.container.children);
    }

    reset() {
        this.container.innerHTML = '';
        this.statusElement.textContent = '';
    }

    async sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async swap(i, j) {
        const tempHeight = this.bars[i].style.height;
        this.bars[i].style.height = this.bars[j].style.height;
        this.bars[j].style.height = tempHeight;

        // Swap labels
        const tempLabel = this.bars[i].querySelector('span').textContent;
        this.bars[i].querySelector('span').textContent = this.bars[j].querySelector('span').textContent;
        this.bars[j].querySelector('span').textContent = tempLabel;

        const tempVal = this.array[i];
        this.array[i] = this.array[j];
        this.array[j] = tempVal;
    }

    async sort(algorithm) {
        this.statusElement.textContent = `Running ${algorithm} sort...`;
        switch (algorithm) {
            case 'selection': await this.selectionSort(); break;
            case 'insertion': await this.insertionSort(); break;
            case 'bubble': await this.bubbleSort(); break;
            case 'merge': await this.mergeSort(0, this.array.length - 1); break;
            case 'quick': await this.quickSort(0, this.array.length - 1); break;
            case 'radix': await this.radixSort(); break;
            case 'shell': await this.shellSort(); break;
            case 'heap': await this.heapSort(); break;
            default: console.error('Unknown algorithm');
        }
        this.statusElement.textContent = `Sorted!`;
        this.bars.forEach(bar => bar.classList.add('sorted'));
    }

    // --- Algorithms ---

    async selectionSort() {
        const n = this.array.length;
        for (let i = 0; i < n; i++) {
            let minIdx = i;
            this.bars[i].classList.add('comparing');
            for (let j = i + 1; j < n; j++) {
                this.bars[j].classList.add('comparing');
                await this.sleep(this.speed);
                if (this.array[j] < this.array[minIdx]) {
                    if (minIdx !== i) this.bars[minIdx].classList.remove('swapping');
                    minIdx = j;
                    this.bars[minIdx].classList.add('swapping');
                } else {
                    this.bars[j].classList.remove('comparing');
                }
            }
            if (minIdx !== i) {
                await this.swap(i, minIdx);
            }
            this.bars[minIdx].classList.remove('swapping', 'comparing');
            this.bars[i].classList.remove('comparing');
            this.bars[i].classList.add('sorted');
        }
    }

    async insertionSort() {
        const n = this.array.length;
        this.bars[0].classList.add('sorted');
        for (let i = 1; i < n; i++) {
            let key = this.array[i];
            let j = i - 1;
            this.bars[i].classList.add('swapping');
            await this.sleep(this.speed);

            while (j >= 0 && this.array[j] > key) {
                this.bars[j].classList.add('comparing');
                await this.sleep(this.speed);

                // Visual shift
                this.bars[j + 1].style.height = this.bars[j].style.height;
                this.bars[j + 1].querySelector('span').textContent = this.bars[j].querySelector('span').textContent;
                this.array[j + 1] = this.array[j];

                this.bars[j].classList.remove('comparing');
                j = j - 1;
            }
            this.array[j + 1] = key;
            this.bars[j + 1].style.height = `${key * 3}px`;
            this.bars[j + 1].querySelector('span').textContent = key;

            this.bars[i].classList.remove('swapping');
            for (let k = 0; k <= i; k++) this.bars[k].classList.add('sorted');
        }
    }

    async bubbleSort() {
        const n = this.array.length;
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                this.bars[j].classList.add('comparing');
                this.bars[j + 1].classList.add('comparing');
                await this.sleep(this.speed);

                if (this.array[j] > this.array[j + 1]) {
                    await this.swap(j, j + 1);
                }

                this.bars[j].classList.remove('comparing');
                this.bars[j + 1].classList.remove('comparing');
            }
            this.bars[n - i - 1].classList.add('sorted');
        }
    }

    async mergeSort(l, r) {
        if (l >= r) return;
        const m = l + Math.floor((r - l) / 2);
        await this.mergeSort(l, m);
        await this.mergeSort(m + 1, r);
        await this.merge(l, m, r);
    }

    async merge(l, m, r) {
        const n1 = m - l + 1;
        const n2 = r - m;
        let L = new Array(n1);
        let R = new Array(n2);

        for (let i = 0; i < n1; i++) L[i] = this.array[l + i];
        for (let j = 0; j < n2; j++) R[j] = this.array[m + 1 + j];

        let i = 0, j = 0, k = l;

        while (i < n1 && j < n2) {
            this.bars[k].classList.add('swapping');
            await this.sleep(this.speed);

            if (L[i] <= R[j]) {
                this.array[k] = L[i];
                this.bars[k].style.height = `${L[i] * 3}px`;
                this.bars[k].querySelector('span').textContent = L[i];
                i++;
            } else {
                this.array[k] = R[j];
                this.bars[k].style.height = `${R[j] * 3}px`;
                this.bars[k].querySelector('span').textContent = R[j];
                j++;
            }
            this.bars[k].classList.remove('swapping');
            k++;
        }

        while (i < n1) {
            this.bars[k].classList.add('swapping');
            await this.sleep(this.speed);
            this.array[k] = L[i];
            this.bars[k].style.height = `${L[i] * 3}px`;
            this.bars[k].querySelector('span').textContent = L[i];
            this.bars[k].classList.remove('swapping');
            i++;
            k++;
        }

        while (j < n2) {
            this.bars[k].classList.add('swapping');
            await this.sleep(this.speed);
            this.array[k] = R[j];
            this.bars[k].style.height = `${R[j] * 3}px`;
            this.bars[k].querySelector('span').textContent = R[j];
            this.bars[k].classList.remove('swapping');
            j++;
            k++;
        }
    }

    async quickSort(low, high) {
        if (low < high) {
            let pi = await this.partition(low, high);
            await this.quickSort(low, pi - 1);
            await this.quickSort(pi + 1, high);
        }
    }

    async partition(low, high) {
        let pivot = this.array[high];
        this.bars[high].classList.add('swapping'); // Pivot
        let i = (low - 1);

        for (let j = low; j <= high - 1; j++) {
            this.bars[j].classList.add('comparing');
            await this.sleep(this.speed);

            if (this.array[j] < pivot) {
                i++;
                await this.swap(i, j);
            }
            this.bars[j].classList.remove('comparing');
        }
        await this.swap(i + 1, high);
        this.bars[high].classList.remove('swapping');
        return (i + 1);
    }

    async radixSort() {
        let max = Math.max(...this.array);
        for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
            await this.countSort(exp);
        }
    }

    async countSort(exp) {
        let output = new Array(this.array.length).fill(0);
        let count = new Array(10).fill(0);

        for (let i = 0; i < this.array.length; i++) {
            count[Math.floor(this.array[i] / exp) % 10]++;
        }

        for (let i = 1; i < 10; i++) {
            count[i] += count[i - 1];
        }

        for (let i = this.array.length - 1; i >= 0; i--) {
            output[count[Math.floor(this.array[i] / exp) % 10] - 1] = this.array[i];
            count[Math.floor(this.array[i] / exp) % 10]--;
        }

        for (let i = 0; i < this.array.length; i++) {
            this.array[i] = output[i];
            this.bars[i].classList.add('swapping');
            await this.sleep(this.speed);
            this.bars[i].style.height = `${this.array[i] * 3}px`;
            this.bars[i].querySelector('span').textContent = this.array[i];
            this.bars[i].classList.remove('swapping');
        }
    }

    async shellSort() {
        let n = this.array.length;
        for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
            for (let i = gap; i < n; i += 1) {
                let temp = this.array[i];
                let j;
                this.bars[i].classList.add('swapping');
                await this.sleep(this.speed);

                for (j = i; j >= gap && this.array[j - gap] > temp; j -= gap) {
                    this.bars[j].style.height = this.bars[j - gap].style.height;
                    this.bars[j].querySelector('span').textContent = this.bars[j - gap].querySelector('span').textContent;
                    this.array[j] = this.array[j - gap];
                    await this.sleep(this.speed);
                }
                this.array[j] = temp;
                this.bars[j].style.height = `${temp * 3}px`;
                this.bars[j].querySelector('span').textContent = temp;
                this.bars[i].classList.remove('swapping');
            }
        }
    }

    async heapSort() {
        let n = this.array.length;

        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            await this.heapify(n, i);
        }

        for (let i = n - 1; i > 0; i--) {
            await this.swap(0, i);
            await this.heapify(i, 0);
        }
    }

    async heapify(n, i) {
        let largest = i;
        let l = 2 * i + 1;
        let r = 2 * i + 2;

        if (l < n && this.array[l] > this.array[largest]) {
            largest = l;
        }

        if (r < n && this.array[r] > this.array[largest]) {
            largest = r;
        }

        if (largest !== i) {
            this.bars[i].classList.add('comparing');
            this.bars[largest].classList.add('comparing');
            await this.sleep(this.speed);

            await this.swap(i, largest);

            this.bars[i].classList.remove('comparing');
            this.bars[largest].classList.remove('comparing');

            await this.heapify(n, largest);
        }
    }
}
