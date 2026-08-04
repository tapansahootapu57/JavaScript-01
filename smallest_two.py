def smallest_two(a,b):
    if a > b :
        return b
    return a

x=int(input("Enter 1st number:"))
y=int(input("Enter 2nd number:"))

print("Smallest is:",smallest_two(x,y))