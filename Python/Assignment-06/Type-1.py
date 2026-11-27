#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-01  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

i = 1

while i <= 4:
    print(i)
    i += 1

# Output : 1
#          2
#          3
#          4





#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-02  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

n = 2

while n <= 8:
    print(n, end=" ")
    n += 2


# Output : 2 4 6 8






#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-03  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


x = 5

while x >= 1:
    print(x, end=" ")
    x -= 1



# Output : 5 4 3 2 1 






#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-04  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

count = 7

while count < 5:
    print("Hello")
    count += 1

print("Finished")


# Output : Finished




#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-05  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

i = 1

while i <= 4:
    i += 1
    print(i, end=" ")



# Output : 2 3 4 5 



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-06  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = 1

while n <= 3:
    print(n, end=" ")
    n += 1

print("Done")


# Output : 1 2 3 Done



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-07  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


x = 1

while x < 10:
    print(x, end=" ")
    x += 2
    x += 1


# Output : 1 4 7



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-08  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


value = 10

while value > 0:
    value -= 3
    print(value, end=" ")



# Output : 7 4 1 -2



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-09  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


i = 1
total = 0

while i <= 4:
    total += i
    i += 1

print(total)


# Output : 10



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-10  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = 1
result = 1

while n <= 4:
    result *= 2
    n += 1

print(result)


# Output : 16






#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-11  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = 11

while n > 0:
    print(n % 3, end=" ")
    n -= 4


# Output : 2 1 0



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-12  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


number = 583

while number > 0:
    print(number // 10, end=" ")
    number //= 10




# Output : 58 5 0



#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-13  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


i = 1

while i <= 6:
    if i % 2 == 0:
        print(i, end=" ")
    i += 1


# Output : 2 4 6





#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-14  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


n = 1

while n <= 5:
    print("Even" if n % 2 == 0 else "Odd", end=" ")
    n += 1


# Output : Odd Even Odd Even Odd






#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-15  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


x = 1

while x < 10:
    print(x, end=" ")
    x *= 2


# Output : 1 2 4 8 






#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-16  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


i = 5

while i > 0:
    print(i, end=" ")
    i -= 2

print("Stop:", i)


# Output : 5 3 1 Stop: -1




#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-17  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


i = 1
result = ""

while i <= 4:
    result += "A"
    print(result)
    i += 1



# Output : A
#          AA
#          AAA
#          AAAA






#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-18  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


word = "PY"

while len(word) < 6:
    print(word)
    word += "T"

print(word)


# Output : PY
#          PYT
#          PYTT
#          PYTTT
#          PYTTTT





#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-19  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


num = 3

while num > 10:
    print("Inside")
    num += 1

print(num)


# Output : 3




#<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  Question-20  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


i = 1

while i <= 4:
    print(i, end=" ")
    i -= 1

print("Finished")


# The program runs an infinite loop because the value of i keeps decreasing instead of increasing. Therefore, the condition i <= 4 always remains true.
