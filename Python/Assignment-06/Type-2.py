#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-21  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 1

while i <= n:
    print(i)
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-22  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))

while n >= 1:
    print(n)
    n -= 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-23  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 2

while i <= n:
    print(i)
    i += 2


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-24  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 1

while i <= n:
    print(i)
    i += 2


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-25  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

k = int(input("Enter K: "))
n = int(input("Enter N: "))
i = k

while i <= n:
    print(i)
    i += k


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-26  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter a number: "))
i = 1

while i <= 10:
    print(n, "x", i, "=", n * i)
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-27  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

start = int(input("Enter START: "))
step = int(input("Enter STEP: "))
i = 1

while i <= 5:
    print(start)
    start += step
    i += 1


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-28  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 1
total = 0

while i <= n:
    total += i
    i += 1

print(total)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-29  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
i = 2
total = 0

while i <= n:
    total += i
    i += 2

print(total)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-30  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = int(input("Enter N: "))
i = 1
total = 0

while i <= n:
    total += i
    i += 2

print(total)



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-31  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


price = int(input("Enter price: "))
quantity = int(input("Enter quantity: "))
i = 1
total = 0

while i <= quantity:
    total += price
    i += 1

print(total)



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-32  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


daily_saving = int(input("Enter daily saving: "))
days = int(input("Enter number of days: "))
i = 1
total = 0

while i <= days:
    total += daily_saving
    i += 1

print(total)


#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-33  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


base = int(input("Enter base: "))
power = int(input("Enter power: "))
i = 1
result = 1

while i <= power:
    result *= base
    i += 1

print(result)



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-34  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = int(input("Enter N: "))
i = 1
factorial = 1

while i <= n:
    factorial *= i
    i += 1

print(factorial)



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-35  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


start = int(input("Enter START: "))
end = int(input("Enter END: "))
total = 0

while start <= end:
    total += start
    start += 1

print(total)



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-36  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = int(input("Enter an even number: "))

while n >= 2:
    print(n)
    n -= 2



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-37  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = int(input("Enter N: "))

while n > 0:
    n //= 2
    print(n)



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-38  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = int(input("Enter N: "))
steps = 0

while n > 0:
    n -= 3
    steps += 1

print(steps)




#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-39  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


saved = int(input("Enter current savings: "))
daily_amount = int(input("Enter daily amount: "))
target = int(input("Enter target: "))
days = 0

while saved < target:
    saved += daily_amount
    days += 1

print(days)



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-40  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


start = int(input("Enter START: "))
step = int(input("Enter STEP: "))

while start >= 0:
    print(start)
    start -= step



