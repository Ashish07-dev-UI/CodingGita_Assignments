# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>


def show_details(name, age):
    print("Name:", name)
    print("Age:", age)


show_details("Riya", 19)
show_details("Aman", 20)



# output => 

#           Name: "Riya"
#           Age: 19

#           Name: "Aman"
#           Age: 20




# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>


def calculate_sum(a, b):
    return a + b


answer = calculate_sum(12, 8)
print("Answer:", answer)
print(calculate_sum(5, 7))


# Answer: 20
# 12


# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>


def multiply(a, b):
    result = a * b
    return result


multiply(4, 5)
print("Function completed")


# 20
# Function com



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>


def square(number):
    return number * number


result = square(5)
final_result = result + 10

print(result)
print(final_result)


# 25
# 35



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>


def calculate(number):
    return number + 5, number * 2


first, second = calculate(10)

print(first)
print(second)
print(first + second)


# 15
# 20
# 35



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-06 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def get_price(price, quantity):
    return price * quantity


bill_1 = get_price(50, 3)
bill_2 = get_price(20, 4)

print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Total:", bill_1 + bill_2)


# Bill 1: 150
# Bill 2: 80
# Total: 230



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-07 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def add(a, b):
    return a + b


def double(number):
    return number * 2


answer = double(add(5, 3))
print(answer)


# 16



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-08 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def rectangle(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter


a, p = rectangle(6, 4)

print("Area:", a)
print("Perimeter:", p)


# Area: 24
# Perimeter: 20



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-09 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def get_discount(price):
    return price * 10 / 100


discount = get_discount(500)
final_price = 500 - discount

print("Discount:", discount)
print("Final price:", final_price)
print("Double discount:", discount * 2)


# Discount: 50.0
# Final price: 450.0
# Double discount: 100.0



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-10 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def first_function(number):
    print(number * 2)


def second_function(number):
    return number * 2


result_1 = first_function(6)
result_2 = second_function(6)

print("First result:", result_1)
print("Second result:", result_2)


# 12
# First result: None
# Second result: 12



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-11 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def greet(name, message="Welcome"):
    print(message, name)


greet("Rohan")
greet("Meera", "Good Morning")


# Welcome Rohan
# Good Morning Meera



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-12 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def calculate_bill(units, rate=5):
    return units * rate


print(calculate_bill(10))
print(calculate_bill(10, 8))
print(calculate_bill(5))


# 50
# 80
# 25



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-13 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def calculate_salary(basic, bonus=1000, deduction=500):
    return basic + bonus - deduction


print(calculate_salary(20000))
print(calculate_salary(20000, 3000))
print(calculate_salary(20000, 3000, 1000))


# 20500
# 22500
# 22000



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-14 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def calculate_total(price, quantity=2):
    total = price * quantity
    return total


amount = calculate_total(150)
print(amount)

amount = calculate_total(150, 4)
print(amount)


# 300
# 600



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-15 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def make_message(name, course="Python", institute="ABC College"):
    return name + " is learning " + course + " at " + institute


print(make_message("Asha"))
print(make_message("Kabir", "Java"))
print(make_message("Neha", "C++", "XYZ Institute"))


# Asha is learning Python at ABC College
# Kabir is learning Java at ABC College
# Neha is learning C++ at XYZ Institute



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-16 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def student(name, age, course):
    print(name)
    print(age)
    print(course)


student(age=18, course="B.Tech", name="Arjun")


# Arjun
# 18
# B.Tech



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-17 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def calculate(a, b, c):
    return a + b * c


print(calculate(c=4, a=2, b=3))
print(calculate(b=5, c=2, a=10))


# 14
# 20



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-18 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def calculate_amount(price, quantity, discount):
    total = price * quantity
    return total - discount


amount = calculate_amount(discount=50, quantity=3, price=200)
print("Payable amount:", amount)


# Payable amount: 550



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-19 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def order(item, quantity=1, price=100):
    return quantity * price


print(order("Pen"))
print(order("Notebook", 3))
print(order("Bag", 2, 500))


# 100
# 300
# 1000



# <<<<<<<<<<<<<<<<<<<<<<<<<< Question-20 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

def introduce(name, age, city):
    print(name, "is", age, "years old and lives in", city)


introduce("Rahul", city="Ahmedabad", age=19)


# Rahul is 19 years old and lives in Ahmedabad