body {
    font-family: sans-serif;
    background-color: #f4f4f9;
    color: #333;
    margin: 0;
    padding: 20px;
}

.container {
    max-width: 500px;
    margin: 0 auto;
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h1 {
    text-align: center;
    color: #4CAF50;
}

section {
    transition: opacity 0.3s ease-in-out;
}

.hidden {
    display: none;
    opacity: 0;
}

.active {
    display: block;
    opacity: 1;
}

input[type="file"] {
    display: block;
    margin: 20px auto;
}

button {
    display: block;
    width: 100%;
    padding: 12px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    cursor: pointer;
}

button:disabled {
    background-color: #ccc;
    cursor: not-allowed;
}

#image-preview {
    max-width: 100%;
    border-radius: 8px;
    margin-bottom: 20px;
}

#loading-spinner {
    text-align: center;
    padding: 20px;
}