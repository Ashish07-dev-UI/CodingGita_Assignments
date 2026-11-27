# #<<<<<<<<<<<<<<<<<<<< Question-1 >>>>>>>>>>>>>>>>>>>>

# def display_welcome():
#     print("==============================")
#     print("   Welcome to Python Programming")
#     print("       Let's learn Functions!")
#     print("==============================")

# display_welcome()
# display_welcome()
# display_welcome()





# #<<<<<<<<<<<<<<<<<<<< Question-2 >>>>>>>>>>>>>>>>>>>>

# def display_student_card(name, age, course):
#     print("+--------------------------------+")
#     print("|         STUDENT CARD           |")
#     print("+--------------------------------+")
#     print(f"| Name  : {name:<23}                  |")
#     print(f"| Age   : {age}                     |")
#     print(f"| Course: {course}                 |")
#     print("+--------------------------------+")

# display_student_card("Rahul", 18, "B.Tech")
# display_student_card("Priya", 19, "BCA")
# display_student_card("Aman", 20, "B.Sc")





# #<<<<<<<<<<<<<<<<<<<< Question-3 >>>>>>>>>>>>>>>>>>>>

# def calculate_square(number):
#     print("Square:", number ** 2)

# def calculate_cube(number):
#     print("Cube:", number ** 3)

# def calculate_double(number):
#     print("Double:", number * 2)

# calculate_square(4)
# calculate_cube(4)
# calculate_double(4)






# #<<<<<<<<<<<<<<<<<<<< Question-4 >>>>>>>>>>>>>>>>>>>>

# def calculate_simple_interest(principal, rate, time):
#     si = (principal * rate * time) / 100
#     amount = principal + si

#     print(f"Principal: {principal}")
#     print(f"Rate: {rate}%")
#     print(f"Time: {time} years")
#     print(f"Simple Interest: {si}")
#     print(f"Total Amount: {amount}")

# calculate_simple_interest(5000, 5, 2)






# #<<<<<<<<<<<<<<<<<<<< Question-5 >>>>>>>>>>>>>>>>>>>>

# def check_even_odd(number):
#     if number % 2 == 0:
#         print(f"{number} is an Even number.")
#     else:
#         print(f"{number} is an Odd number.")

# check_even_odd(12)
# check_even_odd(7)
# check_even_odd(0)
# check_even_odd(-5)






# #<<<<<<<<<<<<<<<<<<<< Question-6 >>>>>>>>>>>>>>>>>>>>

# def find_largest(number_1, number_2):
#     if number_1 >= number_2:
#         return number_1
#     else:
#         return number_2

# result = find_largest(25, 40)
# print("Largest number:", result)






# #<<<<<<<<<<<<<<<<<<<< Question-7 >>>>>>>>>>>>>>>>>>>>

# def celsius_to_fahrenheit(celsius):
#     return (9 / 5) * celsius + 32

# def fahrenheit_to_celsius(fahrenheit):
#     return (5 / 9) * (fahrenheit - 32)

# fahrenheit = celsius_to_fahrenheit(0)
# print(fahrenheit)

# celsius = fahrenheit_to_celsius(98.6)
# print(celsius)





# #<<<<<<<<<<<<<<<<<<<< Question-8 >>>>>>>>>>>>>>>>>>>>

# def calculate_sum_1(a, b):
#     print(a + b)

# def calculate_sum_2(a, b):
#     return a + b

# result_1 = calculate_sum_1(10, 20)
# result_2 = calculate_sum_2(10, 20)

# print("Result from first function:", result_1)
# print("Result from second function:", result_2)






# #<<<<<<<<<<<<<<<<<<<< Question-9 >>>>>>>>>>>>>>>>>>>>

# def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
#     total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
#     percentage = total / 5
#     return total, percentage

# total, percentage = calculate_result(75, 80, 65, 90, 70)

# print("Total Marks:", total)
# print(f"Percentage: {percentage}%")




# #<<<<<<<<<<<<<<<<<<<< Question-10 >>>>>>>>>>>>>>>>>>>>

# def rectangle_details(length, breadth):
#     area = length * breadth
#     perimeter = 2 * (length + breadth)
#     return area, perimeter

# area, perimeter = rectangle_details(10, 5)

# print("Area:", area)
# print("Perimeter:", perimeter)





# #<<<<<<<<<<<<<<<<<<<< Question-11 >>>>>>>>>>>>>>>>>>>>

# def greet_user(name, message="Welcome to Python!"):
#     print(f"Hello {name}!")
#     print(message)

# greet_user("Rahul", "Good Morning!")
# greet_user("Priya")
# greet_user("Aman", message="Keep Learning!")
# greet_user("Neha")




# #<<<<<<<<<<<<<<<<<<<< Question-12 >>>>>>>>>>>>>>>>>>>>

# def calculate_electricity_bill(units, rate=7):
#     bill = units * rate
#     return bill

# bill_1 = calculate_electricity_bill(100)
# bill_2 = calculate_electricity_bill(100, 8)
# bill_3 = calculate_electricity_bill(rate=6, units=100)

# print("Bill 1:", bill_1)
# print("Bill 2:", bill_2)
# print("Bill 3:", bill_3)




# #<<<<<<<<<<<<<<<<<<<< Question-13 >>>>>>>>>>>>>>>>>>>>

# def calculate_salary(basic_salary, bonus=2000, deduction=500):
#     final_salary = basic_salary + bonus - deduction
#     return final_salary

# salary_1 = calculate_salary(25000)
# salary_2 = calculate_salary(25000, 3000)
# salary_3 = calculate_salary(25000, 3000, 1000)
# salary_4 = calculate_salary(basic_salary=25000, deduction=800, bonus=4000)

# print("Salary 1:", salary_1)
# print("Salary 2:", salary_2)
# print("Salary 3:", salary_3)
# print("Salary 4:", salary_4)



# #<<<<<<<<<<<<<<<<<<<< Question-14 >>>>>>>>>>>>>>>>>>>>

# def count_digits(number):
#     count = 0
#     number = abs(number)

#     if number == 0:
#         count = 1
#     else:
#         while number > 0:
#             number = number // 10
#             count += 1

#     return count

# count = count_digits(4826)
# print("Total digits:", count)




# #<<<<<<<<<<<<<<<<<<<< Question-15 >>>>>>>>>>>>>>>>>>>>

# def sum_of_digits(number):
#     total = 0
#     number = abs(number)

#     while number > 0:
#         digit = number % 10
#         total += digit
#         number = number // 10

#     return total

# result = sum_of_digits(482)
# print("Sum of digits:", result)





# #<<<<<<<<<<<<<<<<<<<< Question-16 >>>>>>>>>>>>>>>>>>>>

# def reverse_number(number):
#     reversed_num = 0
#     number = abs(number)

#     while number > 0:
#         digit = number % 10
#         reversed_num = reversed_num * 10 + digit
#         number = number // 10

#     return reversed_num

# result = reverse_number(4826)
# print("Reversed number:", result)







# #<<<<<<<<<<<<<<<<<<<< Question-17 >>>>>>>>>>>>>>>>>>>>

# def is_palindrome(number):
#     original = number
#     reversed_num = 0
#     number = abs(number)

#     while number > 0:
#         digit = number % 10
#         reversed_num = reversed_num * 10 + digit
#         number = number // 10

#     if original == reversed_num:
#         return True
#     else:
#         return False

# result = is_palindrome(121)
# print(result)





# #<<<<<<<<<<<<<<<<<<<< Question-18 >>>>>>>>>>>>>>>>>>>>

# def is_prime(number):
#     if number <= 1:
#         return False

#     for i in range(2, number):
#         if number % i == 0:
#             return False

#     return True

# result = is_prime(17)
# print(result)




# #<<<<<<<<<<<<<<<<<<<< Question-19 >>>>>>>>>>>>>>>>>>>>

# def display_primes(start, end):
#     count = 0
#     print("Prime numbers:", end=" ")

#     for number in range(start, end + 1):
#         if number > 1:
#             is_prime = True

#             for i in range(2, number):
#                 if number % i == 0:
#                     is_prime = False
#                     break

#             if is_prime:
#                 print(number, end=" ")
#                 count += 1

#     if count == 0:
#         print("No prime numbers", end="")

#     print()
#     print("Total prime numbers:", count)

# display_primes(10, 30)







# #<<<<<<<<<<<<<<<<<<<< Question-20 >>>>>>>>>>>>>>>>>>>>

# def display_student_report(name, mark_1, mark_2, mark_3):
#     total = mark_1 + mark_2 + mark_3
#     percentage = (total / 300) * 100

#     if percentage >= 40:
#         result = "PASS"
#     else:
#         result = "FAIL"

#     print("==============================")
#     print("         STUDENT REPORT")
#     print("==============================")
#     print(f"Name       : {name}")
#     print(f"Subject 1  : {mark_1}")
#     print(f"Subject 2  : {mark_2}")
#     print(f"Subject 3  : {mark_3}")
#     print("--------------------------------")
#     print(f"Total      : {total} / 300")
#     print(f"Percentage : {percentage:.2f}%")
#     print(f"Result     : {result}")
#     print("==============================")

# display_student_report("Rahul", 75, 80, 65)
# display_student_report("Priya", 35, 45, 40)
# display_student_report("Aman", 20, 30, 25)