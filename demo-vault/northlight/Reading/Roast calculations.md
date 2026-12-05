---
type: reading
author: Northlight team
status: Finished
rating: 4
tags:
  - reading
  - roasting
  - math
---

# Roast calculations

Weight loss is the share of mass lost in the drum:

$$
\text{loss} = \frac{m_{green} - m_{roasted}}{m_{green}} \times 100
$$

For 12.0 kg in and 10.1 kg out, loss is 15.8%. The same in Python:

```python
def loss(green_kg: float, roasted_kg: float) -> float:
    return (green_kg - roasted_kg) / green_kg * 100

print(round(loss(12.0, 10.1), 1))  # 15.8
```

Results are recorded in [[Roast log]]. Background in the [[Roasting handbook]].
