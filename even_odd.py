def even_odd(num):
    if num == 0:
        return "Even"
    while num>0 :
        if num % 2 == 0 :
            return "Even"
        return "Odd" 
    else:
        return "Negative Number"
    
n=int(input("Enter a number:"))
print(even_odd(n))
    