def largest_two(a,b):
    if a > b :
        return a
    return b

x=int(input("Enter 1st number:"))
y=int(input("Enter 2nd number:"))

print("Largest is:",largest_two(x,y))