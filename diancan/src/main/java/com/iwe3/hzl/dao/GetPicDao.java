package com.iwe3.hzl.dao;

import org.apache.ibatis.annotations.Select;
import org.springframework.stereotype.Repository;

@Repository
public interface GetPicDao {
    @Select("select * from pic1 ")
    String getPic();
}