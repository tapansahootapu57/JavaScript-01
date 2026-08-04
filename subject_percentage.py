def percentage(total):
    return total / 5

s1=float(input("Enter 1st subject marks:"))
s2=float(input("Enter 2nd subject marks:"))
s3=float(input("Enter 3rd subject marks:"))
s4=float(input("Enter 4th subject marks:"))
s5=float(input("Enter 5th subject marks:"))

total=s1+s2+s3+s4+s5

print("Total is:",total)
print("Percentage is:",percentage(total))