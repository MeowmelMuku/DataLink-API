package com.iwe3.hzl.controller;

import com.iwe3.hzl.service.CategoryService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxCategoryController {

    //注入
    @Autowired
    private CategoryService categoryService;

    //查询所有分类信息和菜
    @RequestMapping("/getAllCategory")
    @ResponseBody
    public Result getAllCategory(String keyWord) {
        System.out.println("keyWord:" + keyWord);
        return categoryService.getAllCategory(keyWord);
    }

    @RequestMapping("/getDrinkMenu")
    @ResponseBody
    public Result getDrinkMenu() {
        return categoryService.getDrinkMenu();
    }

    @RequestMapping("/getDessertMenu")
    @ResponseBody
    public Result getDessertMenu() {
        return categoryService.getDessertMenu();
    }

    @RequestMapping("/getSpecialMenu")
    @ResponseBody
    public Result getSpecialtMenu() {
        return categoryService.getSpecialMenu();
    }
}
