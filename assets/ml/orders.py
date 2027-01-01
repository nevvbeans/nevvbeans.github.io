"""三组模拟订单。运行 python orders.py，只需要 Python 标准库。"""
from statistics import mean

# 每一行是一组历史订单。键是公里数，值是三笔实际用时（分钟）。
history = {
    1: [7, 9, 11],
    3: [12, 14, 22],  # 练习：只把 14 改成 15，再改成 18
    5: [18, 24, 27],
}
limit = 15  # 恰好 15 分钟也算准时


def fit(records):
    """用同一批历史记录分别训练分类器和回归器。"""
    classes = {}
    minutes = {}
    for km, times in records.items():
        late_votes = sum(t > limit for t in times)
        classes[km] = "超时" if late_votes > len(times) / 2 else "准时"
        minutes[km] = mean(times)
    return classes, minutes


def predict(models, km):
    """只接收学到的两张表和新单的距离。"""
    classes, minutes = models
    if km not in classes:
        raise ValueError("这个模型还没见过该距离，无法查表预测")
    return classes[km], minutes[km]


if __name__ == "__main__":
    models = fit(history)
    km = 3
    category, estimate = predict(models, km)
    print(f"新订单 {km} 公里，分类预测 {category}，回归预测 {estimate:.2f} 分钟")

    # 封存的三笔新订单。直到计分才查真实用时。
    actual = {1: 8, 3: 17, 5: 25}[km]
    label = "超时" if actual > limit else "准时"
    print(f"实际 {actual} 分钟，{label}")
    print("分类", "答对" if category == label else "答错")
    print(f"回归相差 {abs(estimate - actual):.2f} 分钟")
