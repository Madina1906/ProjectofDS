export type Language = 'en' | 'uz';

export const translations = {
  en: {
    navbar: {
      title: 'Algorithms & Data Structures Visualizer',
      home: 'Home',
      searching: 'Searching',
      sorting: 'Sorting',
      dataStructures: 'Data Structures',
      graphs: 'Graph Algorithms',
      concepts: 'Concepts',
      language: 'Language',
    },
    home: {
      title: 'Algorithms & Data Structures Visualizer',
      description: 'Learn and visualize how algorithms and data structures work with interactive animations and step-by-step execution.',
      getStarted: 'Get Started',
    },
    common: {
      start: 'Start',
      pause: 'Pause',
      nextStep: 'Next Step',
      reset: 'Reset',
      inputArray: 'Input Array (comma-separated)',
      explanation: 'Explanation',
      code: 'Code',
      visualization: 'Visualization',
      timeComplexity: 'Time Complexity',
      spaceComplexity: 'Space Complexity',
    },
    algorithms: {
      linearSearch: {
        title: 'Linear Search',
        description: 'Linear search is the simplest search algorithm that checks every element in an array sequentially until the target is found or the array ends. It works with both sorted and unsorted arrays. Time Complexity: O(n), Space Complexity: O(1).',
        code: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
      },
      binarySearch: {
        title: 'Binary Search',
        description: 'Binary search is an efficient algorithm that works on sorted arrays by repeatedly dividing the search interval in half. It eliminates half of the remaining elements with each comparison. Time Complexity: O(log n), Space Complexity: O(1).',
        code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
      },
      bubbleSort: {
        title: 'Bubble Sort',
        description: 'Bubble sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The process continues until the list is sorted. Time Complexity: O(n²), Space Complexity: O(1).',
        code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      },
      quickSort: {
        title: 'Quick Sort',
        description: 'Quick sort uses divide-and-conquer by selecting a pivot element and partitioning the array around it. Elements smaller than the pivot go to the left, and larger elements go to the right. Time Complexity: O(n log n) average, Space Complexity: O(log n).',
        code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)`,
      },
      jumpSearch: {
        title: 'Jump Search',
        description: 'Jump search works on sorted arrays by jumping ahead by a fixed interval, then linearly searching when the target is in range. The optimal jump size is sqrt(n). Time Complexity: O(√n), Space Complexity: O(1).',
        code: `def jump_search(arr, target):
    n = len(arr)
    step = int(n ** 0.5)
    prev = 0
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(n ** 0.5)
        if prev >= n:
            return -1
    while arr[prev] < target:
        prev += 1
        if prev == min(step, n):
            return -1
    if arr[prev] == target:
        return prev
    return -1`,
      },
      selectionSort: {
        title: 'Selection Sort',
        description: 'Selection sort divides the array into sorted and unsorted portions, repeatedly finding the minimum element from the unsorted portion and placing it at the end of the sorted portion. Time Complexity: O(n²), Space Complexity: O(1).',
        code: `def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      },
      insertionSort: {
        title: 'Insertion Sort',
        description: 'Insertion sort builds the sorted array one item at a time by inserting each element into its correct position among the already sorted elements. Time Complexity: O(n²), Space Complexity: O(1).',
        code: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
      },
      mergeSort: {
        title: 'Merge Sort',
        description: 'Merge sort uses divide-and-conquer by recursively dividing the array into halves, sorting them, and merging them back together. It guarantees O(n log n) in all cases. Time Complexity: O(n log n), Space Complexity: O(n).',
        code: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    return result + left[i:] + right[j:]`,
      },
      heapSort: {
        title: 'Heap Sort',
        description: 'Heap sort uses a heap data structure to sort elements. It builds a max heap and repeatedly extracts the maximum element to form the sorted array. Time Complexity: O(n log n), Space Complexity: O(1).',
        code: `def heap_sort(arr):
    def heapify(n, i):
        largest = i
        left = 2 * i + 1
        right = 2 * i + 2
        if left < n and arr[left] > arr[largest]:
            largest = left
        if right < n and arr[right] > arr[largest]:
            largest = right
        if largest != i:
            arr[i], arr[largest] = arr[largest], arr[i]
            heapify(n, largest)
    
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(i, 0)
    return arr`,
      },
    },
  },
  uz: {
    navbar: {
      title: 'Algoritmlar va Ma\'lumot Tuzilmalari Vizualayzer',
      home: 'Bosh sahifa',
      searching: 'Qidirish',
      sorting: 'Saralash',
      dataStructures: 'Ma\'lumot Tuzilmalari',
      graphs: 'Graf Algoritmlari',
      concepts: 'Tushunchalar',
      language: 'Til',
    },
    home: {
      title: 'Algoritmlar va Ma\'lumot Tuzilmalari Vizualayzer',
      description: 'Interaktiv animatsiyalar va bosma-bosma bajarilish orqali algoritmlar va ma\'lumot tuzilmalarining qanday ishlashini o\'rganing.',
      getStarted: 'Boshlash',
    },
    common: {
      start: 'Boshlash',
      pause: 'To\'xtatish',
      nextStep: 'Keyingi qadam',
      reset: 'Qaytarish',
      inputArray: 'Massiv kiritish (vergul bilan ajratilgan)',
      explanation: 'Tushuntirish',
      code: 'Kod',
      visualization: 'Vizualizatsiya',
      timeComplexity: 'Vaqt Murakkabligi',
      spaceComplexity: 'Joy Murakkabligi',
    },
    algorithms: {
      linearSearch: {
        title: 'Chiziqli qidirish',
        description: 'Chiziqli qidirish - bu eng sodda qidirish algoritmi bo\'lib, maqsad topilgunga yoki massiv tugagunga qadar massivning har bir elementi ketma-ket tekshiriladi. U saralangan va saralangan bo\'lmagan massivlar bilan ishlaydi. Vaqt Murakkabligi: O(n), Joy Murakkabligi: O(1).',
        code: `def chiziqli_qidirish(arr, maqsad):
    for i in range(len(arr)):
        if arr[i] == maqsad:
            return i
    return -1`,
      },
      binarySearch: {
        title: 'Ikkilik qidirish',
        description: 'Ikkilik qidirish - bu saralangan massivlar ustida ishlatiladigan samarali algoritm bo\'lib, qidirish oralig\'ini yarim yarim bo\'lib tashlab beradi. Har bir taqqoslashda qolgan elementlarning yarmini yo\'q qiladi. Vaqt Murakkabligi: O(log n), Joy Murakkabligi: O(1).',
        code: `def ikkilik_qidirish(arr, maqsad):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == maqsad:
            return mid
        elif arr[mid] < maqsad:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
      },
      bubbleSort: {
        title: 'Pufakli saralash',
        description: 'Pufakli saralash ro\'yxat bo\'ylab qadam-qadam o\'tib, qo\'shni elementlarni taqqoslaydi va ular noto\'g\'ri tartibda bo\'lsa almashtiriladi. Jarayon ro\'yxat saralangunga qadar davom etadi. Vaqt Murakkabligi: O(n²), Joy Murakkabligi: O(1).',
        code: `def pufakli_saralash(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      },
      quickSort: {
        title: 'Tez saralash',
        description: 'Tez saralash pivot elementini tanlash va massivni uning atrofida bo\'lish orqali bo\'lin-va-hal qiling. Pivot\'dan kichik elementlar chapga, katta elementlar o\'ngga boradi. Vaqt Murakkabligi: O(n log n) o\'rta, Joy Murakkabligi: O(log n).',
        code: `def tez_saralash(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return tez_saralash(left) + middle + tez_saralash(right)`,
      },
      jumpSearch: {
        title: 'Sakrash qidirish',
        description: 'Sakrash qidirish saralangan massivlar ustida belgilangan oraliqqa sakrab borganda, keyin maqsad diapazonida bo\'lsa chiziqli qidirish qiladi. Optimal sakrash o\'lchamlari sqrt(n). Vaqt Murakkabligi: O(√n), Joy Murakkabligi: O(1).',
        code: `def sakrash_qidirish(arr, maqsad):
    n = len(arr)
    qadam = int(n ** 0.5)
    oldin = 0
    while arr[min(qadam, n) - 1] < maqsad:
        oldin = qadam
        qadam += int(n ** 0.5)
        if oldin >= n:
            return -1
    while arr[oldin] < maqsad:
        oldin += 1
        if oldin == min(qadam, n):
            return -1
    if arr[oldin] == maqsad:
        return oldin
    return -1`,
      },
      selectionSort: {
        title: 'Tanlash saralashi',
        description: 'Tanlash saralashi massivni saralangan va saralangan bo\'lmagan qismlarga bo\'ladi, saralangan bo\'lmagan qismdan minimal elementni qayta-qayta topib saralangan qismning oxiriga qo\'yadi. Vaqt Murakkabligi: O(n²), Joy Murakkabligi: O(1).',
        code: `def tanlash_saralashi(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      },
      insertionSort: {
        title: 'Kiritish saralashi',
        description: 'Kiritish saralashi saralangan massivni har bir elementni saralangan elementlar orasidagi to\'g\'ri joygasiga kiritib bir-bir asosida quradi. Vaqt Murakkabligi: O(n²), Joy Murakkabligi: O(1).',
        code: `def kiritish_saralashi(arr):
    for i in range(1, len(arr)):
        kalit = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > kalit:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = kalit
    return arr`,
      },
      mergeSort: {
        title: 'Birlashma saralashi',
        description: 'Birlashma saralashi bo\'lin-va-hal qilib massivni rekursiv ravishda yarmiga bo\'lib, ularni saralab, ularni qayta birlashtirib. Barcha hollarda O(n log n) kafolatini beradi. Vaqt Murakkabligi: O(n log n), Joy Murakkabligi: O(n).',
        code: `def birlashma_saralashi(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = birlashma_saralashi(arr[:mid])
    right = birlashma_saralashi(arr[mid:])
    return birlas(left, right)

def birlas(left, right):
    natija = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            natija.append(left[i])
            i += 1
        else:
            natija.append(right[j])
            j += 1
    return natija + left[i:] + right[j:]`,
      },
      heapSort: {
        title: 'Xavf saralashi',
        description: 'Xavf saralashi saralash uchun xavf ma\'lumot tuzilmasidan foydalanadi. U maksimal xavfni qurib va maksimal elementni qayta-qayta chiqarib saralangan massivni hosil qiladi. Vaqt Murakkabligi: O(n log n), Joy Murakkabligi: O(1).',
        code: `def xavf_saralashi(arr):
    def xavflashtir(n, i):
        eng_katta = i
        chap = 2 * i + 1
        o_ng = 2 * i + 2
        if chap < n and arr[chap] > arr[eng_katta]:
            eng_katta = chap
        if o_ng < n and arr[o_ng] > arr[eng_katta]:
            eng_katta = o_ng
        if eng_katta != i:
            arr[i], arr[eng_katta] = arr[eng_katta], arr[i]
            xavflashtir(n, eng_katta)
    
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        xavflashtir(n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        xavflashtir(i, 0)
    return arr`,
      },
    },
  },
};

export function getTranslation(language: Language, key: string): string {
  const keys = key.split('.');
  let current: any = translations[language];
  
  for (const k of keys) {
    current = current?.[k];
  }
  
  return current || key;
}
