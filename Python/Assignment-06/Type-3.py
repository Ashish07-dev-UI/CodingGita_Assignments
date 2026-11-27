#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-41  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
count = 0

if n == 0:
    count = 1

while n > 0:
    count += 1
    n = n // 10

print(count)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-42  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
total = 0

while n > 0:
    digit = n % 10
    total += digit
    n //= 10

print(total)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-43  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
reverse = 0

while n > 0:
    digit = n % 10
    reverse = reverse * 10 + digit
    n //= 10

print(reverse)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-44  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
product = 1

if n == 0:
    product = 0

while n > 0:
    digit = n % 10
    product *= digit
    n //= 10

print(product)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-45  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))

while n > 0:
    digit = n % 10
    print(digit)
    n //= 10


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-46  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
last = n % 10

while n >= 10:
    n //= 10

first = n

print("First digit:", first)
print("Last digit:", last)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-47  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
count = 0

if n == 0:
    count = 1

while n > 0:
    digit = n % 10

    if digit % 2 == 0:
        count += 1

    n //= 10

print(count)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-48  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
count = 0

while n > 0:
    digit = n % 10

    if digit % 2 != 0:
        count += 1

    n //= 10

print(count)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-49  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
total = 0

while n > 0:
    digit = n % 10

    if digit % 2 == 0:
        total += digit

    n //= 10

print(total)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-50  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
largest = 0

while n > 0:
    digit = n % 10

    if digit > largest:
        largest = digit

    n //= 10

print(largest)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-51  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
smallest = 9

if n == 0:
    smallest = 0

while n > 0:
    digit = n % 10

    if digit < smallest:
        smallest = digit

    n //= 10

print(smallest)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-52  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
original = n
reverse = 0

while n > 0:
    digit = n % 10
    reverse = reverse * 10 + digit
    n //= 10

if original == reverse:
    print("Palindrome")
else:
    print("Not Palindrome")


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-53  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
d = int(input("Enter D: "))
count = 0

if n == 0 and d == 0:
    count = 1

while n > 0:
    digit = n % 10

    if digit == d:
        count += 1

    n //= 10

print(count)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-54  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
original_digit = n % 10
same = True

while n > 0:
    digit = n % 10

    if digit != original_digit:
        same = False

    n //= 10

if same:
    print("Yes")
else:
    print("No")


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-55  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
last = n % 10
temp = n // 10
first = 0
middle_sum = 0

while temp > 0:
    digit = temp % 10

    if temp >= 10:
        middle_sum += digit
    else:
        first = digit

    temp //= 10

print("First and last digits sum:", first + last)
print("Middle digits sum:", middle_sum)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-56  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 1
factorial = 1

while i <= n:
    factorial *= i
    print(factorial)
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-57  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 1
factorial = 1

while factorial < n:
    i += 1
    factorial *= i

if factorial == n:
    print("Yes")
else:
    print("No")


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-58  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 1
factorial = 1

while factorial * (i + 1) <= n:
    i += 1
    factorial *= i

print(factorial)