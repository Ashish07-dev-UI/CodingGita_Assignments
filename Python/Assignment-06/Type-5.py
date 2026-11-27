
#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-79  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

i = 2
is_prime = True

if n <= 1:
    is_prime = False

while i < n:
    if n % i == 0:
        is_prime = False
        break
    i += 1

if is_prime:
    print("Prime")
else:
    print("Not Prime")


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-80  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

a = int(input("Enter first number: "))
b = int(input("Enter second number: "))

i = 1
hcf = 1

while i <= a and i <= b:
    if a % i == 0 and b % i == 0:
        hcf = i
    i += 1

print(hcf)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-81  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

a = int(input("Enter first number: "))
b = int(input("Enter second number: "))

lcm = a if a > b else b

while True:
    if lcm % a == 0 and lcm % b == 0:
        break
    lcm += 1

print(lcm)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-82  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

i = 1
total = 0

while i < n:
    if n % i == 0:
        total += i
    i += 1

if total == n and n > 1:
    print("Perfect")
else:
    print("Not Perfect")


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-83  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

original = n
total = 0

while n > 0:
    digit = n % 10

    if digit == 0 or digit == 1:
        fact = 1
    elif digit == 2:
        fact = 2
    elif digit == 3:
        fact = 6
    elif digit == 4:
        fact = 24
    elif digit == 5:
        fact = 120
    elif digit == 6:
        fact = 720
    elif digit == 7:
        fact = 5040
    elif digit == 8:
        fact = 40320
    else:
        fact = 362880

    total += fact
    n //= 10

if total == original:
    print("Strong")
else:
    print("Not Strong")


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-84  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

original = n
temp = n
count = 0

if temp == 0:
    count = 1

while temp > 0:
    count += 1
    temp //= 10

total = 0

while n > 0:
    digit = n % 10
    total += digit ** count
    n //= 10

if total == original:
    print("Armstrong")
else:
    print("Not Armstrong")


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-85  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a decimal number: "))

if n == 0:
    print(0)
else:
    binary = 0
    place = 1

    while n > 0:
        remainder = n % 2
        binary += remainder * place
        place *= 10
        n //= 2

    print(binary)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-86  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

i = 1
total = 0

while i <= n:
    if n % i == 0:
        total += i
    i += 1

print(total)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-87  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter number of rows: "))

i = 1

while i <= n:
    j = 1

    while j <= i:
        print(j, end=" ")
        j += 1

    print()
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-88  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

r = int(input("Enter rows: "))
c = int(input("Enter columns: "))

i = 1

while i <= r:
    j = 1

    while j <= c:
        if i == 1 or i == r or j == 1 or j == c:
            print("*", end=" ")
        else:
            print(" ", end=" ")

        j += 1

    print()
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-89  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter number of rows: "))

i = 1

while i <= n:
    print("  " * (n - i), end="")

    j = 1

    while j <= i:
        print("*", end=" ")

        j += 1

    print()
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-90  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

i = 1

while i <= n:
    j = 1

    while j <= n:
        print(i * j, end=" ")
        j += 1

    print()
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-91  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a limit: "))

a = 0
b = 1

while a <= n:
    print(a, end=" ")

    a, b = b, a + b


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-92  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

num = 2

while num <= n:
    i = 2
    is_prime = True

    while i < num:
        if num % i == 0:
            is_prime = False
            break

        i += 1

    if is_prime:
        print(num, end=" ")

    num += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-93  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

num = 0

while num <= n:
    temp = num
    count = 0

    if temp == 0:
        count = 1

    while temp > 0:
        count += 1
        temp //= 10

    temp = num
    total = 0

    while temp > 0:
        digit = temp % 10
        total += digit ** count
        temp //= 10

    if total == num:
        print(num, end=" ")

    num += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-94  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

num = 1

while num <= n:
    i = 1
    total = 0

    while i < num:
        if num % i == 0:
            total += i

        i += 1

    if total == num and num > 1:
        print(num, end=" ")

    num += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-95  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

a = 1

while a < n - a:
    b = n - a

    if a < b:
        print(a, "+", b)

    a += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-96  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

s = int(input("Enter digit sum: "))

num = 10

while num <= 99:
    first = num // 10
    last = num % 10

    if first + last == s:
        print(num, end=" ")

    num += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-97  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

a = int(input("Enter first number: "))
b = int(input("Enter second number: "))

i = 1

while i <= a and i <= b:
    if a % i == 0 and b % i == 0:
        print(i, end=" ")

    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-98  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))

a = 2
found = False

while a <= n // a:
    if n % a == 0:
        b = n // a

        i = 2
        prime_a = True

        while i < a:
            if a % i == 0:
                prime_a = False
                break

            i += 1

        j = 2
        prime_b = True

        while j < b:
            if b % j == 0:
                prime_b = False
                break

            j += 1

        if prime_a and prime_b:
            print(a, "*", b)
            found = True

    a += 1

if not found:
    print("No prime factor pair")
