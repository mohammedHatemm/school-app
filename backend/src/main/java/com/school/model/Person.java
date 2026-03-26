package com.school.model;
import jakarta.persistence.*;
@Entity
@Table(name = "person")
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Person extends BaseEntity {




    @Column(nullable = false)
    private String name ;

    @Column(nullable = false , unique = true)
    private String email ;
    @Column(nullable = false)
    private String password ;

    private int age ;

    @Column(unique = true)
    private String phone;

    public Person() {}
    public Person(String name, String email) {
        this.name = name;
        this.email = email;
    }

    public abstract String getRole();

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }

    public int getAge() {
        return age;
    }

    public String getPhone() {
        return phone;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }





}
