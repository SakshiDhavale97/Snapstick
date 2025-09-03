package com.example.demo.Api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.UserModel;
import com.example.demo.Servecies.UserServecies;

@RestController
@CrossOrigin(origins = "*")
public class UserApi {

    @Autowired
    private UserServecies userService;

    @GetMapping("/test")
    public String test() {
        return "API is working";
    }

    // add user
    @PostMapping("/addUser")
    public String addUser(@RequestBody UserModel user) {

        try {
            boolean isAdded = userService.addUser(user);
            if (isAdded) {
                return "User Added Successfully";
            } else {
                return "User Not Added";
            }
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }

    }

    //check login
    @PostMapping("/checkLogin")
    public String checkLogin(@RequestBody UserModel user) {
        try {
            boolean isValid = userService.checkLogin(user.getEmail(), user.getPassword());
            if (isValid) {
                return "Login Successful";
            } else {
                return "Invalid Credentials";
            }
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

}