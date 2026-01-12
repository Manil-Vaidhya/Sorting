from flask import Flask, render_template

app = Flask(__name__)

ALGORITHMS = [
    {'id': 'selection', 'name': 'Selection Sort', 'description': 'Simple comparison-based sorting algorithm.'},
    {'id': 'insertion', 'name': 'Insertion Sort', 'description': 'Builds the final sorted array one item at a time.'},
    {'id': 'bubble', 'name': 'Bubble Sort', 'description': 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.'},
    {'id': 'merge', 'name': 'Merge Sort', 'description': 'Divide and conquer algorithm that divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.'},
    {'id': 'quick', 'name': 'Quick Sort', 'description': 'Divide and conquer algorithm. It picks an element as pivot and partitions the given array around the picked pivot.'},
    {'id': 'radix', 'name': 'Radix Sort', 'description': 'Non-comparative sorting algorithm. It avoids comparison by creating and distributing elements into buckets according to their radix.'},
    {'id': 'shell', 'name': 'Shell Sort', 'description': 'In-place comparison sort. It can be seen as either a generalization of sorting by exchange (bubble sort) or sorting by insertion (insertion sort).'},
    {'id': 'heap', 'name': 'Heap Sort', 'description': 'Comparison-based sorting technique based on Binary Heap data structure.'},
]

from algorithms import ALGORITHM_CODE

@app.route('/')
def index():
    return render_template('index.html', algorithms=ALGORITHMS)

@app.route('/learn/<algorithm_id>')
def learn(algorithm_id):
    algo = next((item for item in ALGORITHMS if item['id'] == algorithm_id), None)
    if algo:
        code = ALGORITHM_CODE.get(algorithm_id, "Code not available.")
        return render_template('learn.html', algo=algo, code=code)
    return "Algorithm not found", 404

@app.route('/simulation')
def simulation():
    return render_template('simulation.html', algorithms=ALGORITHMS)

if __name__ == '__main__':
    app.run(debug=True)
