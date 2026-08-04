def simple_interest(p,t,r):
    return (p*t*r)/100

p=float(input("Enter Principal Amount:"))
t=float(input("Enter Time:"))
r=float(input("Enter rate of interest"))

print("Simple Interest is:",simple_interest(p,t,r))