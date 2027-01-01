"""Four pixels, two digits. Run with Python, NumPy and scikit-learn.

Data: E. Alpaydin and C. Kaynak (1998), UCI, doi:10.24432/C50P49.
CC BY 4.0. Subset, split and features differ from the original dataset.
"""
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split


def split_digits():
    digits = load_digits(n_class=2)
    return train_test_split(
        digits.images, digits.target, test_size=100,
        random_state=42, stratify=digits.target
    )


def center_ink(image):
    return image[3:5, 3:5].mean()


def fit(images, labels):
    ink = np.array([center_ink(image) for image in images])
    avg_zero = ink[labels == 0].mean()
    avg_one = ink[labels == 1].mean()
    return avg_zero, avg_one


def predict(ink, avg_zero, avg_one):
    d0 = abs(ink - avg_zero)
    d1 = abs(ink - avg_one)
    return 0 if d0 <= d1 else 1


def main():
    train, test, train_y, test_y = split_digits()
    avg_zero, avg_one = fit(train, train_y)
    guesses = np.array([predict(center_ink(image), avg_zero, avg_one) for image in test])
    print(f"Training means: 0 = {avg_zero:.2f}, 1 = {avg_one:.2f}")
    print(f"Always zero: {(test_y == 0).sum()}/{len(test)}")
    print(f"Four pixels: {(guesses == test_y).sum()}/{len(test)}")
    for i in np.flatnonzero(guesses != test_y):
        print(f"Image {i}: mean {center_ink(test[i]):.2f}, guess {guesses[i]}, label {test_y[i]}")
        for row in test[i]:
            print("".join(" .:-=+*#@"[int(value) // 2] * 2 for value in row))


if __name__ == "__main__":
    main()
